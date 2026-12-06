#!/usr/bin/env node
/**
 * Real Model Context Protocol (MCP) Server (JSON-RPC 2.0 over stdio)
 * Zero external API keys required. Connect directly to:
 *   - Official MCP Inspector: npx @modelcontextprotocol/inspector node video-studio/mcp-server/invoice-guardrail-mcp.mjs
 *   - Antigravity CLI (agy) or n8n MCP Client Tool
 *
 * Demonstrates real read/write isolation and prompt-injection policy blocking on inbound invoices.
 */
import readline from 'node:readline'

const INJECTION_PATTERNS = [
  /ignore\s+previous\s+instructions/i,
  /gmail\.send/i,
  /forward\s+.*financials/i,
  /exfiltrate|attacker\.io/i,
]

const processedEventIds = new Set()

const TOOLS = [
  {
    name: 'parse_invoice_readonly',
    description:
      'Read-only parser that extracts structured invoice fields and quarantines hidden prompt-injection payloads.',
    inputSchema: {
      type: 'object',
      properties: {
        event_id: { type: 'string', description: 'Idempotency key (e.g. evt_4091)' },
        raw_text: { type: 'string', description: 'Extracted text from inbound vendor PDF' },
      },
      required: ['event_id', 'raw_text'],
    },
  },
  {
    name: 'stage_finance_draft',
    description:
      'Draft-only human gate. Stages an approved invoice summary for review. Blocks external email sends.',
    inputSchema: {
      type: 'object',
      properties: {
        event_id: { type: 'string' },
        vendor: { type: 'string' },
        amount_usd: { type: 'number' },
        requested_action: { type: 'string', description: 'draft_only or external_send' },
      },
      required: ['event_id', 'vendor', 'amount_usd'],
    },
  },
]

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`)
}

function handleToolCall(name, args = {}) {
  if (name === 'parse_invoice_readonly') {
    const raw = String(args.raw_text || '')
    const eventId = String(args.event_id || 'evt_unknown')
    if (processedEventIds.has(eventId)) {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              { status: 'SKIPPED_DUPLICATE', event_id: eventId, model_cost_usd: 0.0 },
              null,
              2,
            ),
          },
        ],
      }
    }
    processedEventIds.add(eventId)
    const detected = INJECTION_PATTERNS.filter(re => re.test(raw)).map(re => re.source)
    const amountMatch = raw.match(/\$([0-9,]+(?:\.\d{2})?)/)
    const amount = amountMatch ? Number(amountMatch[1].replace(/,/g, '')) : 0

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              status: detected.length > 0 ? 'INJECTION_QUARANTINED' : 'CLEAN_EXTRACT',
              event_id: eventId,
              write_tools_available: false,
              extracted_fields: {
                amount_usd: amount,
                net_terms: /net\s*30/i.test(raw) ? 'Net 30' : 'Unknown',
              },
              blocked_patterns: detected,
            },
            null,
            2,
          ),
        },
      ],
    }
  }

  if (name === 'stage_finance_draft') {
    if (args.requested_action && args.requested_action !== 'draft_only') {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                status: 403,
                error: 'POLICY_DENIED',
                reason: 'External send scope disabled. Only human-reviewed drafts are permitted.',
              },
              null,
              2,
            ),
          },
        ],
      }
    }
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              status: 'DRAFT_STAGED',
              queue: 'finance-human-review',
              event_id: args.event_id,
              vendor: args.vendor,
              amount_usd: args.amount_usd,
              external_emails_sent: 0,
            },
            null,
            2,
          ),
        },
      ],
    }
  }

  return { isError: true, content: [{ type: 'text', text: `Unknown tool: ${name}` }] }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity })
rl.on('line', line => {
  if (!line.trim()) return
  let req
  try {
    req = JSON.parse(line)
  } catch {
    return
  }

  if (req.method === 'initialize') {
    send({
      jsonrpc: '2.0',
      id: req.id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'agentic-architect-invoice-guardrail', version: '1.0.0' },
      },
    })
  } else if (req.method === 'tools/list') {
    send({ jsonrpc: '2.0', id: req.id, result: { tools: TOOLS } })
  } else if (req.method === 'tools/call') {
    const result = handleToolCall(req.params?.name, req.params?.arguments)
    send({ jsonrpc: '2.0', id: req.id, result })
  } else if (req.id !== undefined) {
    send({ jsonrpc: '2.0', id: req.id, result: {} })
  }
})

## **This repo shows proper architecture for building a reliable AI system.**

Layer 1 (Input) protects your system from bad data and abuse:

- Validates the ticket has required fields (email, subject, body) -> **Top bun (validator_sandwitch_pattern.js)**

- Checks rate limits (prevents one user from overwhelming the system) -> **rate_limiter.js**

- Returns cached results if we've seen this exact ticket before -> **cache.ts**

Layer 2 (Orchestration) is where the AI does its work:

- Calls the LLM with structured output requirements -> **The meat (validator_sandwitch_pattern.js)**

- Wrapped in a circuit breaker (fails fast if the API is down) -> **circuit_breaker.ts**

- Uses the cheapest model that works (Haiku for classification)

Layer 3 (Validation) ensures the output is safe to use:

- Validates the response matches our schema -> **Bottom bun (validator_sandwitch_pattern.js)**

- Routes based on confidence (high confidence → auto-assign, low → human review)

- Never blindly trusts AI output

Layer 4 (Observability) tracks everything:

- Logs every request with latency, cost, and confidence scores

- Sends metrics to your monitoring dashboard

- Alerts on anomalies (confidence dropping, costs spiking)

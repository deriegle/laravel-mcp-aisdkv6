# Laravel MCP & AI SDK v6 Example

This is a simple example showing how to setup a Laravel MCP server and use it with the AI SDK v6.

## Setup

Required: PHP 8.4, Node 22, Composer 2

Setup the project

```bash
composer setup
```

## Run the example

### Run the Laravel server

```bash
composer dev
```

Get an OPENAI_API_KEY or change the example to use another model.

```bash
OPENAI_API_KEY={your-api-key} node example.ts
```

### Example Output

```
{
  laravelTools: {
    currentWeather: {
      description: 'Fetches the current weather forecast for a specified location.',
      title: undefined,
      inputSchema: [Object],
      execute: [AsyncFunction: execute],
      type: 'dynamic',
      _meta: undefined
    }
  }
}

The current weather in New York is 68°F.
```

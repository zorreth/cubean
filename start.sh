#!/bin/sh
set -e

bun run migrate
exec bun server.js

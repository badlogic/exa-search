#!/bin/bash

set -e

echo "Installing exa-search tools..."

# Install dependencies
npm install

# Create symlinks in a PATH directory
INSTALL_DIR="$HOME/.local/bin"
mkdir -p "$INSTALL_DIR"

for script in *.js; do
  if [ -f "$script" ] && [ "$script" != "node_modules" ]; then
    ln -sf "$(pwd)/$script" "$INSTALL_DIR/$script"
    echo "✓ Linked $script"
  fi
done

echo ""
echo "Installation complete!"
echo ""
echo "Make sure $INSTALL_DIR is in your PATH."
echo "Add this to your ~/.zshrc or ~/.bashrc if needed:"
echo '  export PATH="$HOME/.local/bin:$PATH"'
echo ""
echo "Set your Exa API key:"
echo "  export EXA_API_KEY='your-api-key-here'"
echo ""
echo "Get your API key from: https://exa.ai"

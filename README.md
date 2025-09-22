# PromptSpark

A Base MiniApp that provides randomized creative prompts and tool tips to designers, writers, and coders on Farcaster.

## Features

- **Random Prompt Generator**: Get instant creative prompts across design, writing, and coding disciplines
- **Micro-Tip Delivery**: Each prompt includes actionable tips and best practices
- **Tool Spotlight**: Learn about creative tools and methodologies
- **Creative Challenges**: Timed challenges to encourage quick practice and experimentation
- **Farcaster Frames Integration**: Native social sharing and interaction

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Update your environment variables:
   - `NEXT_PUBLIC_BASE_URL`: Your app's URL (use `http://localhost:3000` for development)
   - `NEXT_PUBLIC_MINIKIT_API_KEY`: Your MiniKit API key from Base

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) to see the app

## Frame Testing

To test the Farcaster Frame functionality:

1. Use a Frame validator like [Warpcast Frame Validator](https://warpcast.com/~/developers/frames)
2. Enter your local URL: `http://localhost:3000/api/prompt`
3. Test the frame interactions

## Deployment

Deploy to Vercel or your preferred hosting platform:

1. Connect your repository to Vercel
2. Set your environment variables in the deployment settings
3. Deploy!

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **MiniKit** for Base integration
- **Farcaster Frames** for social interaction

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

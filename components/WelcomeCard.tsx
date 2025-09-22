export function WelcomeCard() {
  return (
    <div className="text-center py-8">
      <div className="text-6xl mb-4 animate-fade-in">⚡</div>
      <h1 className="text-2xl font-bold text-foreground mb-2 animate-slide-up">
        PromptSpark
      </h1>
      <p className="text-muted-foreground mb-6 animate-slide-up">
        Ignite your creativity with instant, actionable prompts
      </p>
      
      <div className="prompt-card">
        <h2 className="text-lg font-semibold mb-4 text-foreground">
          Ready to spark your creativity?
        </h2>
        <p className="text-muted-foreground mb-6">
          Get randomized creative prompts for design, writing, and coding with actionable tips to level up your skills.
        </p>
        
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="text-accent">🎨</span>
            <span>Design challenges and UI/UX tips</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="text-accent">✍️</span>
            <span>Writing prompts and copywriting techniques</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="text-accent">💻</span>
            <span>Coding challenges and best practices</span>
          </div>
        </div>
      </div>
      
      <div className="mt-6">
        <p className="text-sm text-muted-foreground">
          Click "Get a Spark!" to receive your first creative prompt
        </p>
      </div>
    </div>
  );
}

import { Prompt } from '../lib/types';

interface PromptCardProps {
  prompt: Prompt;
}

export function PromptCard({ prompt }: PromptCardProps) {
  const getCategoryIcon = (category: Prompt['category']) => {
    switch (category) {
      case 'design':
        return '🎨';
      case 'writing':
        return '✍️';
      case 'code':
        return '💻';
      default:
        return '⚡';
    }
  };

  const getCategoryColor = (category: Prompt['category']) => {
    switch (category) {
      case 'design':
        return 'text-pink-600';
      case 'writing':
        return 'text-green-600';
      case 'code':
        return 'text-blue-600';
      default:
        return 'text-accent';
    }
  };

  return (
    <div className="prompt-card">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">{getCategoryIcon(prompt.category)}</span>
        <span className={`text-sm font-medium uppercase tracking-wide ${getCategoryColor(prompt.category)}`}>
          {prompt.category}
        </span>
      </div>
      
      <h2 className="text-lg font-semibold text-foreground mb-4 leading-relaxed">
        {prompt.text}
      </h2>
      
      <div className="tip-display">
        <div className="flex items-start gap-2">
          <span className="text-accent text-sm font-medium">💡 Tip:</span>
          <p className="text-sm text-foreground leading-relaxed">
            {prompt.tip}
          </p>
        </div>
      </div>
      
      {prompt.challenge_details && (
        <div className="mt-4 p-3 bg-accent bg-opacity-10 rounded-md border border-accent border-opacity-20">
          <div className="flex items-start gap-2">
            <span className="text-accent text-sm font-medium">🎯 Challenge:</span>
            <p className="text-sm text-foreground leading-relaxed">
              {prompt.challenge_details}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

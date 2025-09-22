interface FrameContainerProps {
  children: React.ReactNode;
}

export function FrameContainer({ children }: FrameContainerProps) {
  return (
    <div className="frame-container">
      <div className="grid grid-cols-1 gap-6">
        {children}
      </div>
    </div>
  );
}

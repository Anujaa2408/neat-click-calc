import Calculator from "@/components/Calculator";

const Index = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[image:var(--gradient-background)]">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-3 bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
            Modern Calculator
          </h1>
          <p className="text-muted-foreground text-lg">
            Clean, responsive, and powerful
          </p>
        </div>
        <Calculator />
      </div>
    </div>
  );
};

export default Index;

import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Ha ocurrido un error inesperado.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('App ErrorBoundary:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] flex items-center justify-center p-6 bg-[#FFF9E6] text-[#2B4D27]">
          <div className="max-w-md w-full rounded-3xl border border-white/60 bg-white/75 backdrop-blur-xl p-6 shadow-xl space-y-4">
            <h1 className="font-serif text-2xl font-semibold text-[#1A6F5D]">
              Ifá Reo Adashe
            </h1>
            <p className="text-sm text-[#2B4D27]/90 leading-relaxed">
              Ocurrió un inconveniente al cargar esta sección. Puede recargar la vista para
              continuar estudiando.
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="min-h-[44px] px-5 rounded-2xl bg-[#2E7D32] hover:bg-[#1A6F5D] text-white text-sm font-medium cursor-pointer"
            >
              Reintentar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

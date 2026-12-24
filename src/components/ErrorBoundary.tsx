import React, { Component } from 'react';
import type { ReactNode } from 'react';
import { ErrorState } from './StateViews';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/** Beklenmeyen bir cokmede beyaz ekran yerine hata ekrani gosterir. */
export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error('Uygulama hatası:', error);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <ErrorState
          message="Beklenmeyen bir hata oluştu."
          onRetry={() => this.setState({ hasError: false })}
        />
      );
    }
    return this.props.children;
  }
}

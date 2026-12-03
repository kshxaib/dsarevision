import React from 'react';
import { ArrowLeft, RefreshCw, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center p-8 text-center animate-fadeIn">
          <div className="w-12 h-12 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-heading font-semibold text-ink-text mb-2">
            Unable to display problem
          </h2>
          <p className="text-sm text-ink-muted max-w-md mb-6">
            {this.state.error?.message || 'An unexpected error occurred while loading this view.'}
          </p>
          <div className="flex items-center gap-3">
            {this.props.onReset && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  this.props.onReset();
                }}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Pattern
              </Button>
            )}
            <Button
              size="sm"
              onClick={() => window.location.reload()}
              className="gap-2 bg-amber-accent text-ink-bg hover:bg-amber-accent-hover font-medium"
            >
              <RefreshCw className="w-4 h-4" />
              Reload
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

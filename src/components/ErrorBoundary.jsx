import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('UI ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{padding:'2rem',maxWidth:800,margin:'0 auto',textAlign:'center'}}>
          <h1>Ocurrió un error</h1>
          <p>Por favor recarga la página. Si persiste, contáctanos.</p>
        </main>
      );
    }
    return this.props.children;
  }
}

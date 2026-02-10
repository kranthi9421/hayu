import { Component } from "react";

type ErrorProps = {
  children: React.ReactNode;
};

type ErrorState = {
  hasError: boolean;
};

class Error extends Component<ErrorProps, ErrorState> {
  constructor(props: any) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something wrong</h1>;
    }
    return this.props.children;
  }
}

export default Error;




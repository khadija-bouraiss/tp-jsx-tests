function withLogging(WrappedComponent) {
    return function EnhancedComponent(props) {
        console.log(' Props reçues par', WrappedComponent.name, ':', props);
        return <WrappedComponent {...props} />;
    };
}

export default withLogging;
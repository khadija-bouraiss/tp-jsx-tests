function withTimestamp(WrappedComponent) {
    return function EnhancedComponent(props) {
        const maintenant = new Date().toLocaleTimeString('fr-FR');
        return (
            <div>
                <WrappedComponent {...props} />
                <small className="timestamp">🕐 Rendu à : {maintenant}</small>
            </div>
        );
    };
}

export default withTimestamp;
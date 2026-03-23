function DataLoader({ render }) {
    const data = ['Khadija', 'Ahmed', 'Chayma'];
    return <div>{render(data)}</div>;
}

export default DataLoader;
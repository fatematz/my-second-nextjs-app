const NotFound = () => {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f9f9f9',
            fontFamily: 'sans-serif',
            color: '#333',
            textAlign: 'center',
            gap: '12px'
        }}>
            <h1 style={{ fontSize: '80px', margin: 0, color: '#e74c3c' }}>404</h1>
            <h2 style={{ fontSize: '22px', margin: 0, fontWeight: 500 }}>Page Not Found</h2>
            <p style={{ color: '#888', margin: '4px 0 20px' }}>
                The page you're looking for doesn't exist.
            </p>
            <a href="/" style={{
                padding: '10px 24px',
                backgroundColor: '#e74c3c',
                color: '#fff',
                borderRadius: '6px',
                textDecoration: 'none',
                fontSize: '14px'
            }}>
                Go Home
            </a>
        </div>
    );
};
 
export default NotFound;
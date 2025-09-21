export function Banner() {
    return (
        <>
        <div style={{ display: 'flex', alignItems: 'center', padding: '24px', background: '#f5f5f5', borderRadius: '8px' }}>
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
                alt="ReactJS Logo"
                style={{ width: '120px', height: '120px', marginRight: '32px' }}
            />
            <div>
                <h2 style={{ margin: '0 0 12px 0' }}>ReactJS Course Highlights</h2>
                <ul style={{ margin: 0, paddingLeft: '20px' }}>
                    <li>Understand React fundamentals</li>
                    <li>Build interactive UIs with components</li>
                    <li>State management and hooks</li>
                    <li>Routing and navigation</li>
                    <li>Project-based learning</li>
                </ul>
            </div>
        </div>
        </>
    )
}
 
export default Banner
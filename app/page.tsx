export default function Home() {
  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ maxWidth: '36rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 600, color: '#37352f', marginBottom: '1rem' }}>
          Welcome to Notes
        </h1>
        <p style={{ fontSize: '1rem', color: '#9b9a97', marginBottom: '2rem', lineHeight: 1.6 }}>
          Select a note from the sidebar to view or edit it, or click the <strong>+</strong> button to create a new note.
        </p>
        <p style={{ fontSize: '0.875rem', color: '#9b9a97' }}>
          All changes are saved automatically.
        </p>
      </div>
    </div>
  );
}

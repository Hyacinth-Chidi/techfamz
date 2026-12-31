/** Three slanted lines. The last one is shorter and blue, like the arm of the logo. Open, it is a cross. */
export function MenuIcon({ open = false }: { open?: boolean }) {
  return (
    <svg width="28" height="20" viewBox="0 0 28 20" aria-hidden="true">
      {open ? (
        <path d="M4.5 0H9L23.5 20H19ZM19 0H23.5L9 20H4.5Z" fill="currentColor" />
      ) : (
        <>
          <path d="M0 0H28L25.5 3.2H0ZM0 8.4H28L25.5 11.6H0Z" fill="currentColor" />
          <path d="M0 16.8H17L14.5 20H0Z" fill="#3d82ff" />
        </>
      )}
    </svg>
  );
}

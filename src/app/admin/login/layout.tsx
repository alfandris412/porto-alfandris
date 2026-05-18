export const metadata = { title: 'Login' };

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin-panel">{children}</div>;
}

export function Link({ children, ...props }: React.ComponentPropsWithRef<'a'>) {
  return <a {...props}>{children}</a>;
}

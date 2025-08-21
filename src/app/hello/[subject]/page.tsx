export const dynamicParams = true;

export function generateStaticParams() {
  return [
    {
      subject: "world",
    },
  ];
}

export default async function HelloWorld({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;

  return <div>Hello {subject}</div>;
}

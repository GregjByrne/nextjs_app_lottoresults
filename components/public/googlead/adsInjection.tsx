type AdsInjectionProps = {
  pId: string;
};

const AdsInjection = ({ pId }: AdsInjectionProps) => {
  if (!pId) return null;

  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${pId}`}
      crossOrigin="anonymous"
    />
  );
};

export default AdsInjection;
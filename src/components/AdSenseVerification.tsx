export default function AdSenseVerification() {
  return (
    <>
      <meta name="google-adsense-account" content="ca-pub-9279583389810634" />
      <template
        data-adsense-disabled=""
        dangerouslySetInnerHTML={{
          __html: '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9279583389810634" crossorigin="anonymous"></script>',
        }}
      />
    </>
  );
}

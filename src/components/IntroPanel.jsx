import IntroIllustration from './IntroIllustration.jsx';

export default function IntroPanel() {
  return (
    <section className="intro">
      <h1 className="intro__title">
        Finish!
        <br />
        Upload Your Resume
      </h1>
      <p className="intro__desc">
        Upload your resume, the platform will help you parse and optimize, you
        can also skip this step
      </p>
      <div className="intro__art" aria-hidden="true">
        <IntroIllustration />
      </div>
    </section>
  );
}

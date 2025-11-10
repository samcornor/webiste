import type { Metadata } from 'next';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Accessibility Statement | Dr. Sarah Martinez',
  description:
    'Our commitment to making our website accessible to everyone, including people with disabilities.',
};

export default function AccessibilityPage() {
  return (
    <div className="pt-20">
      <section className="py-24 bg-gradient-to-b from-secondary-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Accessibility Statement" />

          <Card variant="elevated" padding="lg" className="prose prose-lg dark:prose-invert max-w-none">
            <p className="lead text-xl text-gray-700 dark:text-gray-300 mb-6">
              Dr. Sarah Martinez is committed to ensuring digital accessibility for people with
              disabilities. We are continually improving the user experience for everyone and
              applying the relevant accessibility standards.
            </p>

            <h2>Conformance Status</h2>
            <p>
              The Web Content Accessibility Guidelines (WCAG) defines requirements for designers
              and developers to improve accessibility for people with disabilities. It defines
              three levels of conformance: Level A, Level AA, and Level AAA.
            </p>
            <p>
              This website is partially conformant with WCAG 2.1 level AA. Partially conformant
              means that some parts of the content do not fully conform to the accessibility
              standard.
            </p>

            <h2>Measures to Support Accessibility</h2>
            <p>Dr. Sarah Martinez takes the following measures to ensure accessibility:</p>
            <ul>
              <li>Include accessibility as part of our mission statement</li>
              <li>Integrate accessibility into our procurement practices</li>
              <li>Provide continual accessibility training for our staff</li>
              <li>Assign clear accessibility goals and responsibilities</li>
              <li>Employ formal accessibility quality assurance methods</li>
            </ul>

            <h2>Accessibility Features</h2>
            <p>Our website includes the following accessibility features:</p>
            <ul>
              <li>
                <strong>Keyboard Navigation:</strong> All interactive elements can be accessed
                using keyboard controls
              </li>
              <li>
                <strong>Screen Reader Support:</strong> Semantic HTML and ARIA labels for
                assistive technologies
              </li>
              <li>
                <strong>Color Contrast:</strong> Text and interactive elements meet WCAG AA
                contrast ratios
              </li>
              <li>
                <strong>Resizable Text:</strong> Text can be resized up to 200% without loss of
                functionality
              </li>
              <li>
                <strong>Alternative Text:</strong> All images include descriptive alt text
              </li>
              <li>
                <strong>Clear Navigation:</strong> Consistent navigation structure across all
                pages
              </li>
              <li>
                <strong>Focus Indicators:</strong> Visible focus states for keyboard navigation
              </li>
              <li>
                <strong>Form Labels:</strong> All form inputs have clear, descriptive labels
              </li>
            </ul>

            <h2>Technical Specifications</h2>
            <p>
              Accessibility of this website relies on the following technologies to work with the
              particular combination of web browser and any assistive technologies or plugins
              installed on your computer:
            </p>
            <ul>
              <li>HTML5</li>
              <li>CSS3</li>
              <li>JavaScript</li>
              <li>ARIA (Accessible Rich Internet Applications)</li>
            </ul>

            <h2>Limitations and Alternatives</h2>
            <p>
              Despite our best efforts to ensure accessibility of this website, there may be some
              limitations. Below is a description of known limitations, and potential solutions.
              Please contact us if you observe an issue not listed below.
            </p>
            <p>
              <strong>Known limitations:</strong>
            </p>
            <ul>
              <li>
                Third-party embedded content (such as maps or social media widgets) may not be
                fully accessible
              </li>
              <li>Some PDF documents may not be fully accessible</li>
              <li>Legacy content may not meet current accessibility standards</li>
            </ul>

            <h2>Assessment Approach</h2>
            <p>
              Dr. Sarah Martinez assessed the accessibility of this website by the following
              approaches:
            </p>
            <ul>
              <li>Self-evaluation</li>
              <li>Automated testing tools</li>
              <li>Manual accessibility testing</li>
              <li>User testing with assistive technologies</li>
            </ul>

            <h2>Feedback</h2>
            <p>
              We welcome your feedback on the accessibility of this website. Please let us know if
              you encounter accessibility barriers:
            </p>
            <ul>
              <li>
                <strong>Email:</strong> accessibility@sarahmartinez.com
              </li>
              <li>
                <strong>Phone:</strong> (555) 123-4567
              </li>
              <li>
                <strong>Address:</strong> 123 Wellness Ave, Suite 200, San Francisco, CA 94102
              </li>
            </ul>
            <p>
              We try to respond to feedback within 5 business days and will work with you to
              provide the information, service, or transaction you need in an accessible format.
            </p>

            <h2>Compatibility with Browsers and Assistive Technology</h2>
            <p>
              This website is designed to be compatible with the following assistive technologies:
            </p>
            <ul>
              <li>Screen readers (JAWS, NVDA, VoiceOver)</li>
              <li>Screen magnification software</li>
              <li>Speech recognition software</li>
              <li>Browser text-to-speech</li>
            </ul>
            <p>This website is tested with the following browsers:</p>
            <ul>
              <li>Google Chrome (latest version)</li>
              <li>Mozilla Firefox (latest version)</li>
              <li>Safari (latest version)</li>
              <li>Microsoft Edge (latest version)</li>
            </ul>

            <h2>Formal Complaints</h2>
            <p>
              If you wish to report a complaint about our compliance with accessibility standards,
              you can contact us using the information provided above. We will investigate your
              complaint and respond within 10 business days.
            </p>

            <h2>Date</h2>
            <p>
              This statement was created on January 1, 2024 using the W3C Accessibility Statement
              Generator Tool.
            </p>

            <hr />

            <p className="text-sm text-gray-600 dark:text-gray-400">
              This accessibility statement applies only to the website located at
              https://sarahmartinez.com
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}

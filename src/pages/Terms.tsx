import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";

export const Terms = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-6 py-12">
        {/* Back Button */}
        <div className="mb-8">
          <Link to="/">
            <Button variant="outline" className="glass-button border-border/30 rounded-lg">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold gradient-text mb-4">Terms of Service</h1>
          <p className="text-muted-foreground text-lg">
            Terms and conditions for using TagVault
          </p>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto glass-card rounded-xl p-8">
          <div className="prose prose-invert max-w-none">
            <p className="text-muted-foreground mb-6">
              <strong>Last updated:</strong> January 2024
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Acceptance of Terms</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  By accessing and using TagVault, you accept and agree to be bound by the terms and provision 
                  of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Description of Service</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  TagVault is a Discord server directory that allows users to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Discover and browse Discord servers</li>
                  <li>Submit their own Discord servers for listing</li>
                  <li>Search and filter servers by various criteria</li>
                  <li>Access public Discord server information</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Server Submission Guidelines</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  When submitting a server to TagVault, you agree that:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>You own or have permission to submit the Discord server</li>
                  <li>The server complies with Discord's Terms of Service and Community Guidelines</li>
                  <li>The server is family-friendly and does not contain NSFW content</li>
                  <li>The invite link provided is permanent and publicly accessible</li>
                  <li>All submitted information is accurate and not misleading</li>
                  <li>The server does not promote illegal activities, hate speech, or harassment</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Content Moderation</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  TagVault reserves the right to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Review and approve server submissions before listing</li>
                  <li>Remove servers that violate our guidelines at any time</li>
                  <li>Modify or edit server descriptions for clarity and compliance</li>
                  <li>Temporarily or permanently ban servers from our directory</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">User Responsibilities</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Users of TagVault are responsible for:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Using the service in accordance with these terms</li>
                  <li>Respecting the terms of service of Discord servers they join</li>
                  <li>Not attempting to abuse or exploit our service</li>
                  <li>Reporting inappropriate content or servers to us</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Prohibited Activities</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The following activities are strictly prohibited:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Submitting servers that violate Discord's Terms of Service</li>
                  <li>Attempting to manipulate or spam our submission system</li>
                  <li>Using automated tools to scrape or harvest data from our site</li>
                  <li>Submitting false or misleading information about servers</li>
                  <li>Attempting to gain unauthorized access to our systems</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibent gradient-text mb-4">Disclaimers</h2>
              <div className="space-y-4 text-muted-foreground">
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>TagVault is not affiliated with Discord Inc.</li>
                  <li>We are not responsible for the content or activities within listed Discord servers</li>
                  <li>Server information may not always be up-to-date or accurate</li>
                  <li>We do not guarantee the availability or uptime of our service</li>
                  <li>Users join Discord servers at their own discretion and risk</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Limitation of Liability</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  TagVault and its creators shall not be liable for any direct, indirect, incidental, special, 
                  or consequential damages resulting from the use or inability to use our service, including 
                  but not limited to damages for loss of profits, data, or other intangible losses.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Intellectual Property</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The TagVault name, logo, and website design are the intellectual property of its creators. 
                  Discord and related trademarks are the property of Discord Inc. Server icons and descriptions 
                  remain the property of their respective server owners.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Changes to Terms</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  We reserve the right to modify these terms at any time. Changes will be posted on this page 
                  with an updated date. Continued use of TagVault after changes constitutes acceptance of the 
                  new terms.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold gradient-text mb-4">Contact Information</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  For questions about these Terms of Service, please contact us through our social media 
                  channels listed on the main page.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
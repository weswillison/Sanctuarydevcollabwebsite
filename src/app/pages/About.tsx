import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import {
  Heart,
  Leaf,
  Mail,
  Phone,
  ArrowRight,
  Handshake,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { useSEO } from "@/app/hooks/useSEO";
import heroImage from "figma:asset/e04b5ddcf6b09092fedb3464492259e9e686797c.png";
import cricketDentonImage from "figma:asset/0c3216a43fa67afce06141b76c66a1b76af289e1.png";
import daveBrindleyImage from "figma:asset/7014f2814f9b68183784c6c5453d179ffb444c02.png";
import mattPeaceImage from "@/assets/mattPeaceProfile.JPG";
import wesWillisonImage from "@/assets/wesProfilePic.jpg";
import jasonBoyersImage from "@/assets/jasonBoyersProfile.jpeg";
import timBrokoppImage from "@/assets/timBrokoppProfile.jpg";

export function About() {
  useSEO({
    title: 'About Us',
    description: 'Learn about Sanctuary Development Collaborative\'s mission to help churches steward their properties for congregational vitality and community flourishing.'
  });
  const values = [
    {
      icon: Heart,
      title: "Mission-Focused",
      description:
        "We believe decisions about land and facilities are first and foremost ministry decisions. We help you steward your property in ways that faithfully support your mission, reflect your values, and strengthen your witness in the community.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description:
        "We seek solutions that are viable for the long term—financially, environmentally, and operationally. Our goal is to help ministries remain healthy and effective for generations, not just solve short-term challenges.",
    },
    {
      icon: Handshake,
      title: "Partnership",
      description: `This work is best done together. We collaborate with church leaders, denominational bodies, community stakeholders, and financial and training partners to ensure decisions are well-informed, shared, and rooted in trust.`,
    },
  ];

  const teamMembers = [
    {
      name: "Rev. Cricket Denton",
      image: cricketDentonImage,
      bio: "Cricket is an ordained deacon in the United Methodist Church and serves as Pastor for Student and Mission Ministries at Haddonfield UMC. She earned her Master of Divinity from Drew Theological School and is committed to refugee resettlement, affordable housing, and creating safe spaces of welcome and support. She lives in New Jersey with her husband and two daughters, where she continues to invest in community partnerships that help individuals and families find stability, belonging, and hope.",
    },
    {
      name: "Dave Brindley",
      image: daveBrindleyImage,
      bio: "Dave has worked for Cru (Campus Crusade) for over 20 years, the last 16 in West Philly. The past 3 years, he has worked under Cru's City ministry embedded at Resurrection Philadelphia, focusing on efforts to leverage their properties for greater missional engagement. Outside of ministry, he is the zoning chair for Walnut Hill Community Association and is an organizer for the 5th Sq, a pro-housing organization. Dave can often be found biking around the city he loves.",
    },
    {
      name: "Tim Brokopp",
      image: timBrokoppImage,
      bio: "Tim brings more than 25 years of nonprofit leadership experience in finance, operations, and international development. He leads NonProfit Impact Advisors, which helps small and mid-sized nonprofits with bookkeeping, financial management, operations and strategy. He also co-founded Amoveo Group, which partners with local leaders on community projects in Mexico, Philadelphia, and Ireland. At Sanctuary, Tim leads funding strategy and business development, helping shape the research model and proposals that will place regional pastoral workers alongside local churches. Tim grew up in Central Africa, later led organizations in Gabon, and speaks fluent French. He holds a BA in religion and intercultural studies from Nyack College and lives in Media, PA.",
    },
    {
      name: "Jason Boyers",
      image: jasonBoyersImage,
      bio: "Jason brings more than 28 years of experience serving churches and church plants as a pastor and elder. He has also served on nonprofit boards, where he has provided administrative leadership and financial management support. In addition, Jason has spent nearly 25 years as a network sales engineer, giving him a strong appreciation for organizational strategy, operations, and the business realities facing mission-driven organizations. Jason feels a clear calling to come alongside pastors, leaders, and organizations to help them more effectively fulfill their missions. In his free time, Jason enjoys home remodeling, creating music, and serving others in practical ways.",
    },
    {
      name: "Matt Peace",
      image: mattPeaceImage,
      bio: "Matt serves with World Relief's Churches of Welcome, equipping churches to welcome refugees and immigrants. As former Director of Envision, he has worked across 78 countries in global partnerships and cross-cultural development. He most recently led a refugee resettlement agency, working directly on the urgent needs of affordable housing and holistic community support. Outside of work, he's planning his next trip or cheering on the Phillies and Chelsea FC.",
    },
    {
      name: "Robert V. Peters",
      bio: "Robert is a seasoned developer and consultant who has helped create over 5,000 units of affordable housing and raised more than $1 billion to finance projects serving very low-income and vulnerable populations. A former Mennonite minister and graduate of CMBC and AMBS, he brings a faith-informed commitment to justice, community, and service into all of his work. He has partnered with churches across denominations to reimagine underutilized properties, transforming them into vibrant community assets and new forms of ministry. He lives in Germantown with his wife.",
    },
    {
      name: "Wes Willison",
      image: wesWillisonImage,
      bio: <>Wes is a Realtor serving the Philadelphia region. Before entering real estate, he served in churches across the country — primarily within the Vineyard movement — where his passion for the integration of faith, community, and place was formed. He holds a BA in Political Science from Swarthmore College and an MDiv from Princeton Theological Seminary, where his thesis examined the theology of the built environment via architecture and affordances. Wes lives in Kensington with his wife and two corgis, and serves on the boards of <a href="https://nkcdc.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground transition-colors">NKCDC</a> and <a href="https://thesimpleway.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground transition-colors">The Simple Way</a>.</>,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image */}
      <div
        className="relative h-[400px] md:h-[500px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 to-foreground/50" />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl mb-4 text-white">
            About Us
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Mission Statement */}
          <Card className="p-8 mb-12 bg-gradient-to-br from-accent/5 to-primary/5">
            <h2 className="text-2xl mb-1 text-center">
              Our Mission
            </h2>
            <p className="text-lg text-center text-muted-foreground">
              To equip churches and denominations to develop
              their underutilized buildings and land as engines
              for congregational vitality and community
              flourishing.
            </p>
          </Card>

          {/* Story */}
          <div className="mb-12">
            <h2 className="text-3xl mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Our buildings are getting older and emptier.
                These properties, given to us as gifts from past
                generations, have become present burdens.
                100,000 church property transitions are
                projected by 2030. This emergency cannot be
                ignored any longer. This is a dramatic change
                that our current church leaders are not equipped
                to handle on their own with their current tools.
                We want to train and support church leaders to
                navigate these transitions deftly by integrating
                theological and pastoral education with real
                estate development expertise.
              </p>
              <h3>What sets us apart:</h3>
              <p> - A commitment to engaging in this work as a
                form of ministry within the life of faith in
                your church faith context
                <br />- Hand-holding through the development process
                <br />- On-the-ground expertise partnering with contractors and engineers, evaluating developers, and navigating zoning questions
              </p>
            </div>
          </div>

          {/* Values */}
          <div>
            <h2 className="text-3xl mb-8 text-center">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-0.5">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="mt-0 mb-0">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          {/* Team Members */}
          <div className="mt-16">
            <div className="py-8">
              <h2 className="text-3xl mb-8 text-center">
                Meet Our Team
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {teamMembers.map((member, index) => (
                  <Card key={index} className="p-6 text-center">
                    {member.image ? (
                      <div
                        className="w-24 h-24 rounded-full bg-cover bg-center mx-auto mb-0.5"
                        style={{
                          backgroundImage: `url(${member.image})`,
                        }}
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-0.5">
                        <span className="text-xl text-primary font-medium">
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </span>
                      </div>
                    )}
                    <h3 className="mt-0 mb-0">{member.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {member.bio}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Us Section */}
          <div className="mt-16">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 to-accent/10">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl mb-4">
                  Ready to Start the Conversation?
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Let's discuss how we can help your church
                  navigate these ministry and real estate opportunities with
                  confidence and clarity.
                </p>

                <Link to="/contact">
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground text-xl px-12 py-8"
                  >
                    Get in Touch{" "}
                    <ArrowRight className="w-6 h-6 ml-2" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
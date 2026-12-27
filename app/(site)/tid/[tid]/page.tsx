import { Metadata } from "next";
import { notFound } from "next/navigation";
import { TIDCard } from "@/components/tid/TIDCard";
import { DownloadCardButton } from "@/components/tid/DownloadCardButton";
import { ShareButtons } from "@/components/tid/ShareButtons";

async function getDeveloperData(tid: string) {
  const { prisma } = await import("@/lib/prisma");
  
  const developer = await prisma.developer.findUnique({
    where: { tid: tid.toUpperCase() },
    select: {
      tid: true,
      fullName: true,
      role: true,
      skills: true,
      githubUrl: true,
      country: true,
      createdAt: true,
    },
  });

  return developer;
}

export async function generateMetadata({ params }: { params: Promise<{ tid: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const developer = await getDeveloperData(resolvedParams.tid);

  if (!developer) return { title: "TID Not Found" };

  const title = `${developer.fullName} - Techfamz Identity (${developer.tid})`;
  const description = `Verify ${developer.fullName}'s Techfamz Developer Identity (${developer.role}). Join the ecosystem.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "profile",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function TIDVerificationPage({ params, searchParams }: { params: Promise<{ tid: string }>, searchParams: Promise<{ new?: string, existing?: string }> }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const developer = await getDeveloperData(resolvedParams.tid);

  if (!developer) {
    notFound();
  }

  const baseUrl = process.env.NEXTAUTH_URL || "https://www.techfamz.com";
  const url = `${baseUrl}/tid/${developer.tid}`;
  
  const isNew = resolvedSearchParams.new === "true";
  const isExisting = resolvedSearchParams.existing === "true";

  const issued = new Date(developer.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" });

  return (
    <main className="band-blue pt-9 pb-16 lg:pt-16 lg:pb-[100px]">
      <div className="wrap">
        {isNew && (
          <p role="status" className="mb-8 bg-white px-5 py-4 font-[650] text-black">
            🎉 Your TID has been created and added to the Techfamz registry. A welcome email with your details is on its way.
          </p>
        )}

        {isExisting && (
          <p role="status" className="mb-8 bg-white px-5 py-4 font-[650] text-black">
            👋 Welcome back. This email already has a TID, so here is your existing passport.
          </p>
        )}

        <div className="grid items-center gap-11 lg:grid-cols-[1.25fr_1fr] lg:gap-[60px]">
          <TIDCard developer={developer} baseUrl={baseUrl} />

          <div>
            <h2 className="display display-3">Passport Control Panel</h2>
            <p className="lede mt-3.5 mb-7">Export your credentials or share your verification badge.</p>
            <DownloadCardButton elementId="tid-card" fileName={`${developer.tid}-passport.png`} />
            <div className="mt-6">
              <ShareButtons url={url} tid={developer.tid} />
            </div>
            <p className="mt-6 text-sm text-text-muted">Issued {issued}</p>
          </div>
        </div>
      </div>
    </main>
  );
}

import { BookOpen, User, GraduationCap, Calendar, FileText } from "lucide-react";
import { CodeBlock } from "./components/CodeBlock";
import { ImageGallery } from "./components/ImageGallery";

const GALLERY_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlciUyMGluZnJhc3RydWN0dXJlfGVufDF8fHx8MTc3OTE0MjA4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    caption: "Server rack infrastructure in a data center",
    author: "Kevin Ache",
  },
  {
    url: "https://images.unsplash.com/photo-1667984390538-3dea7a3fe33d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlciUyMGluZnJhc3RydWN0dXJlfGVufDF8fHx8MTc3OTE0MjA4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    caption: "3D render of cloud computing concept",
    author: "Growtika",
  },
  {
    url: "https://images.unsplash.com/photo-1639066648921-82d4500abf1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlciUyMGluZnJhc3RydWN0dXJlfGVufDF8fHx8MTc3OTE0MjA4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    caption: "Large-scale electronic equipment room",
    author: "Matthieu Beaumont",
  },
  {
    url: "https://images.unsplash.com/photo-1690627931320-16ac56eb2588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlciUyMGluZnJhc3RydWN0dXJlfGVufDF8fHx8MTc3OTE0MjA4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    caption: "Cloud computing concept visualization",
    author: "Hazel Z",
  },
  {
    url: "https://images.unsplash.com/photo-1646627927863-19874c27316b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2NrZXIlMjBjb250YWluZXIlMjBkZXBsb3ltZW50JTIwRGV2T3BzfGVufDF8fHx8MTc3OTE0MjA4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    caption: "Docker logo — containerization platform",
    author: "Rubaitul Azad",
  },
  {
    url: "https://images.unsplash.com/photo-1703227373720-cff89520dd31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxkb2NrZXIlMjBjb250YWluZXIlMjBkZXBsb3ltZW50JTIwRGV2T3BzfGVufDF8fHx8MTc3OTE0MjA4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    caption: "Shipping containers — the metaphor behind Docker",
    author: "Bernd Dittrich",
  },
];

const INFO = {
  subject: "Cloud Computing & Distributed Systems",
  subjectCode: "CS-501",
  student: "Your Name Here",
  studentId: "ID: 000000",
  teacher: "Prof. Teacher Name",
  date: "May 18, 2026",
  assignment: "Assignment 1 — Introduction to Containerization",
  institution: "Master's Program · Computer Science",
};

function InfoCard({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub?: string }) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-lg bg-accent/50 border border-border">
      <div className="mt-0.5 text-muted-foreground">{icon}</div>
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
        <p className="text-foreground">{value}</p>
        {sub && <p className="text-sm text-muted-foreground">{sub}</p>}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Crimson top bar */}
      <div className="h-2 bg-primary w-full" />

      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded bg-primary text-primary-foreground">
              <BookOpen size={18} />
            </div>
            <span className="text-sm text-muted-foreground tracking-wide uppercase">{INFO.institution}</span>
          </div>
          <h1 className="mb-1">{INFO.subject}</h1>
          <p className="text-muted-foreground">{INFO.subjectCode} · {INFO.assignment}</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        {/* Metadata grid */}
        <section>
          <h2 className="mb-4">Assignment Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InfoCard
              icon={<User size={16} />}
              label="Student"
              value={INFO.student}
              sub={INFO.studentId}
            />
            <InfoCard
              icon={<GraduationCap size={16} />}
              label="Instructor"
              value={INFO.teacher}
            />
            <InfoCard
              icon={<Calendar size={16} />}
              label="Submission Date"
              value={INFO.date}
            />
            <InfoCard
              icon={<FileText size={16} />}
              label="Assignment"
              value={INFO.assignment}
            />
          </div>
        </section>

        {/* Content */}
        <section className="space-y-4">
          <h2>Overview</h2>
          <p className="text-muted-foreground leading-relaxed">
            This assignment covers the fundamentals of containerization using Docker. You will learn how
            to build, run, and manage containers, as well as how to create Docker images from a{" "}
            <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">Dockerfile</code>.
          </p>
        </section>

        {/* Terminal commands section */}
        <section className="space-y-4">
          <h2>Commands</h2>
          <p className="text-muted-foreground">Install Docker and verify the installation:</p>

          <CodeBlock
            isCommand
            code="sudo apt-get update && sudo apt-get install -y docker.io"
            title="Install Docker (Ubuntu/Debian)"
          />

          <CodeBlock
            isCommand
            code="docker --version"
            title="Verify installation"
          />

          <CodeBlock
            isCommand
            code="docker run hello-world"
            title="Run first container"
          />
        </section>

        {/* Code section */}
        <section className="space-y-4">
          <h2>Code Example</h2>
          <p className="text-muted-foreground">
            Sample <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">Dockerfile</code> for a Node.js application:
          </p>

          <CodeBlock
            language="dockerfile"
            title="Dockerfile"
            code={`FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000
CMD ["node", "server.js"]`}
          />

          <p className="text-muted-foreground">Build and run the image:</p>

          <CodeBlock
            isCommand
            code="docker build -t my-node-app . && docker run -p 3000:3000 my-node-app"
            title="Build & run"
          />
        </section>

        {/* Multi-line code block */}
        <section className="space-y-4">
          <h2>Python Script Example</h2>
          <CodeBlock
            language="python"
            title="hello.py"
            code={`import os

def greet(name: str) -> str:
    return f"Hello, {name}! Running on container: {os.uname().nodename}"

if __name__ == "__main__":
    print(greet("World"))`}
          />
        </section>

        {/* Image Gallery */}
        <section className="space-y-2">
          <ImageGallery images={GALLERY_IMAGES} title="Visual References" />
          <p className="text-sm text-muted-foreground">
            Click any image to open the full-size lightbox. Use arrow keys or buttons to navigate.
          </p>
        </section>

        {/* Footer note */}
        <section className="pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground text-center">
            {INFO.subject} · {INFO.subjectCode} · {INFO.date}
          </p>
        </section>
      </main>
    </div>
  );
}

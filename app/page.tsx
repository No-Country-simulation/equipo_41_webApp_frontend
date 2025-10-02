import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, FileText, Shield, Zap } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="font-sans text-lg font-bold text-primary-foreground">C</span>
            </div>
            <span className="font-sans text-xl font-semibold text-foreground">CreditoPYME</span>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#beneficios" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Beneficios
            </Link>
            <Link href="#como-funciona" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Cómo Funciona
            </Link>
            <Link href="#contacto" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Contacto
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Iniciar Sesión</Link>
            </Button>
            <Button asChild>
              <Link href="/registro">Comenzar</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
            <Zap className="h-4 w-4" />
            Aprobación en 48 horas
          </div>
          <h1 className="mb-6 font-sans text-4xl font-bold leading-tight text-balance text-foreground md:text-6xl">
            Financiamiento rápido para tu PYME
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-muted-foreground md:text-xl">
            Solicita créditos de forma 100% digital. Sin papeleo, sin complicaciones. Obtén el capital que necesitas
            para hacer crecer tu negocio.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/registro">
                Solicitar Crédito
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent" asChild>
              <Link href="#como-funciona">Ver Cómo Funciona</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="bg-secondary/50 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-sans text-3xl font-bold text-foreground md:text-4xl">
              ¿Por qué elegir CreditoPYME?
            </h2>
            <p className="text-lg text-muted-foreground">La forma más rápida y segura de obtener financiamiento</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-sans text-xl font-semibold text-foreground">Proceso Rápido</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Completa tu solicitud en minutos y obtén una respuesta en menos de 48 horas.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Shield className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-2 font-sans text-xl font-semibold text-foreground">100% Seguro</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Tus datos están protegidos con encriptación de nivel bancario y verificación KYC.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-sans text-xl font-semibold text-foreground">Sin Papeleo</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Todo el proceso es digital. Carga tus documentos y firma electrónicamente.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="como-funciona" className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-sans text-3xl font-bold text-foreground md:text-4xl">Cómo Funciona</h2>
            <p className="text-lg text-muted-foreground">Obtén tu crédito en 4 simples pasos</p>
          </div>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-8">
              {[
                {
                  step: "01",
                  title: "Regístrate",
                  description: "Crea tu cuenta con tu correo electrónico y completa tu perfil empresarial.",
                },
                {
                  step: "02",
                  title: "Completa la Solicitud",
                  description: "Llena el formulario con la información de tu empresa y el monto que necesitas.",
                },
                {
                  step: "03",
                  title: "Carga Documentos",
                  description: "Sube los documentos requeridos de forma segura y firma digitalmente.",
                },
                {
                  step: "04",
                  title: "Recibe tu Crédito",
                  description: "Una vez aprobado, el dinero se deposita directamente en tu cuenta.",
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary font-sans text-xl font-bold text-primary-foreground">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="mb-2 font-sans text-xl font-semibold text-foreground">{item.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 font-sans text-3xl font-bold md:text-4xl">¿Listo para impulsar tu negocio?</h2>
          <p className="mb-8 text-lg opacity-90">Comienza tu solicitud hoy y obtén el financiamiento que necesitas</p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/registro">
              Solicitar Crédito Ahora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <span className="font-sans text-lg font-bold text-primary-foreground">C</span>
                </div>
                <span className="font-sans text-xl font-semibold text-foreground">CreditoPYME</span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Financiamiento rápido y seguro para pequeñas y medianas empresas.
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-sans text-sm font-semibold text-foreground">Producto</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Créditos
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Tasas
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Requisitos
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-sans text-sm font-semibold text-foreground">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Sobre Nosotros
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-sans text-sm font-semibold text-foreground">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Privacidad
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Términos
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Seguridad
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            © 2025 CreditoPYME. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}

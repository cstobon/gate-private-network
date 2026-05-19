import { BookOpen, User, GraduationCap, Calendar, FileText } from "lucide-react";
import { CodeBlock } from "./components/CodeBlock";
import { CommandExplainer } from "./components/CommandExplainer";
import { ImageGallery } from "./components/ImageGallery";
import { ContentBlock } from "./components/ContentBlock";
import * as React from 'react';


const GALLERY_IMAGES = [
  {
    url: "./images/Oracle_VM_1.jpeg",
    caption: "VirtualBox Configuraciones",
    author: "",
  },
  {
    url: "./images/Oracle_VM_2.jpeg",
    caption: "VirtualBox Configuraciones",
    author: "",
  },
  {
    url: "./images/Oracle_VM_3.jpeg",
    caption: "VirtualBox Configuraciones",
    author: "",
  },
  {
    url: "./images/Oracle_VM_4.jpeg",
    caption: "GRUB",
    author: "",
  },
  {
    url: "./images/Oracle_VM_5.jpeg",
    caption: "Kernel panic al arrancar la máquina virtual",
    author: "",
  },
  {
     url: "./images/Oracle_VM_6.jpeg",
    caption: "Jerarquía de directorios en la imagen ISO",
    author: "",
  },
];

const INFO = {
  subject: "Seguridad en Sistemas de información",
  subjectCode: "",
  student: "Edgar Tobón Sosa",
  studentId: "",
  teacher: "Luis Gerardo de la Fraga",
  date: "Lunes 18 de Mayo, 2026",
  assignment: "Tarea 1: Hacer el disco ISO ejecutable con el núcleo de Linux y arrancarlo desde Virtualbox.",
  institution: " Maestría en Ciencias de la Computación · CINVESTAV",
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
              label="Alumno"
              value={INFO.student}
              sub={INFO.studentId}
            />
            <InfoCard
              icon={<GraduationCap size={16} />}
              label="Profesor"
              value={INFO.teacher}
            />
            <InfoCard
              icon={<Calendar size={16} />}
              label="Fecha de entrega"
              value={INFO.date}
            />
            <InfoCard
              icon={<FileText size={16} />}
              label="Tarea"
              value={INFO.assignment}
            />
          </div>
        </section>

        {/* Content */}
        <section className="space-y-4">
          <h2>Resumen</h2>
          <p className="text-muted-foreground leading-relaxed">
            En el presente reporte se detalla el procedimiento para la configuración y construcción de un sistema
            operativos Linux mínimo ejecutable a partir de una distribución base Debian GNU/Linux.  
          </p>
        </section>

        {/* Introduction */}
        <section className="space-y-4">
          <h2>Introducción</h2>
          <p className="text-muted-foreground leading-relaxed">
           El estandar de jerarquias de archivos (FHS) en sistemas operativos basados en Unix define estructuras
           estrictas para garantizar la portabilidad y estabilidad del software. <br />

           Dentro de esta jerarquía, el directorio 
           <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">/boot</code> destaca como el espacio crítico 
           que aloja a los elementos de software indispensables para inicializar la máquina antes de montar el sistema de archivos
           raiz definitivo. Comprender el acomplamientos entre firmware de la placa base (BIOS/UEFI), el gestor de arranque y el núcleo
           de ejecución es fundamental para configurar un sistema operativo Linux mínimo y funcional.
          </p>
        </section>

        {/* Development Environment */}

        <section className="space-y-4">
          <h2>Entorno de desarrollo (Arquitectura y SO)</h2>
          <p className="text-muted-foreground leading-relaxed">
            Para conocer la infraestructura de computo y el SO se realizó la llamada al comando:
          </p>
        </section>

          <CommandExplainer
            title="Información del sistema"
            command="unanme -a"
            output="Linux etoboncs-dell 6.12.86-1 #1 SMP PREEMPT_DYNAMIC Debian 6.12.86-1 (2026-05-08)x86_64 GNU/Linux"
            explanation="La salida indica el identificador del host (etoboncs-dell), núcleo del sistema operativo (Kernel linux 6.12.86-1), Distribución base (Debian 6.12.86-1), arquitectura de Hardware (x86_64)."
          />

          {/* Directories */}
        <section className="space-y-4">
          <h2>Organización de directorios</h2>
          <p className="text-muted-foreground leading-relaxed">
            Para la creación de la imagen ISO se optó por la distribución de archivos y directorios estándar de Debian GNU/Linux, con una estructura jerárquica que incluye:
            <ul className="list-disc list-inside mt-2">
              <li><code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">iso</code></li>
              <li><code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">iso/boot</code></li>
              <li><code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">iso/boot/grub</code> </li>
            </ul>
           
          </p>
        </section>

        {/* Kernel */}
        <section className="space-y-4">
          <h2>Kernel</h2>
          <p className="text-muted-foreground leading-relaxed">
            El análisis exploratorio del directorio /boot reveló la coexistencia de múltiples versiones de kernels (ej. 6.12.73 y 6.12.86), 
            lo cual constituye una directiva de redundancia y tolerancia a fallos nativa de Debian, para nuestro sistema mínimo se optó por conservar únicamente la versión 6.12.86-1:
            <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">vmlinuz-6.12.86+deb13-amd64 .</code> 
          </p>
        </section>

        <CommandExplainer
            title="Copia del kernel"
            command="cp /boot/vmlinuz-6.12.86+deb13-amd64 ."
            output=""
            explanation="Dentro del directorio iso/boot se copió el kernel de Linux versión 6.12.86-1."
          />        

        {/* GRUB */}
        <section className="space-y-4">
          <h2>grub-mkrescue</h2>
          <p className="text-muted-foreground leading-relaxed">
           Para arrancar el sistema haremos uso del comando <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">grub-mkrescue</code> para localizar
           el archivo binario ejecutable asociado al comando podemos utilizar which: 
          </p>
        </section>

        <CommandExplainer
            title="Comando which"
            command="which grub-mkrescue"
            output="/usr/bin/grub-mkrescue"
            explanation="Retorna la ubicación del ejecutable de grub-mkrescue, el cual se encuentra en /usr/bin/grub-mkrescue."
          />       

          {/* i386-pc */}
          <section className="space-y-4">
          <h2>i386-pc</h2>
          <p className="text-muted-foreground">
            Debido a que los nuevos arrancadores utilizan el estandar EFI en lugar del antiguo sistema BIOS,
            no existe la carpeta <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">i386-pc</code> y en
            su lugar se encuentra la carpeta <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">x86_64-efi</code>, por lo
            que se tuvo que descargar los archivos con el siguiente comando:
          </p> 

          <CommandExplainer
            title="Instlación i386-pc"
            command="sudo apt install grub-pc-bin"
            output=""
            explanation="Instala el paquete grub-pc-bin que contiene los archivos necesarios para el arranque en modo BIOS (i386-pc)."
          />  

          </section>

        {/* haceImagen.sh */}
         <section className="space-y-4">
          <h2>haceImagen.sh</h2>
          <p className="text-muted-foreground">
            Ya que contamos con la carpeta <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">i386-pc</code> ya podemos crear el archivo 
            <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">haceImagen.sh</code>  que se encargará de generar la imagen ISO con el siguiente contenido:
          </p> 
          </section>

            {/* Shell-only block */}
          <ContentBlock
            type="shell"
            title="haceImagen.sh"
            caption=""
            code={`# Generar imagen ISO con grub-mkrescue
grub-mkrescue -d /usr/lib/grub/i386-pc -o ImagenLinux.iso iso`}
          />

          {/* grub.cfg */}
          <section className="space-y-4">
          <h2>grub.cfg</h2>
          <p className="text-muted-foreground">
            Copiamos el archivo <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">grub.cfg</code> al directorio 
            <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">iso/boot/grub</code>:
          </p> 
          </section>

          <CommandExplainer
            title="Copia de grub.cfg"
            command="cp /boot/grub/grub.cfg ."
            output=""
            explanation="Copia el archivo de configuración de GRUB al directorio iso/boot/grub para que sea incluido en la imagen ISO."
          />  

          <p className="text-muted-foreground">
            Ahora hay que realizar cambios sobre el archivo grub.cfg de tal forma que quede con el siguiente contenido:
          </p> 

             {/* grub.cfg block */}
          <ContentBlock
            type="shell"
            title="grub.cfg"
            caption=""
            code={`#
# DO NOT EDIT THIS FILE
#
# It is automatically generated by grub-mkconfig using templates
# from /etc/grub.d and settings from /etc/default/grub
#
menuentry 'Mi Sistema Minimo' {
echo 'Loading Linux 6.12.86+deb13-amd64 ...'
linux /boot/vmlinuz-6.12.86+deb13-amd64 ro quiet
# echo 'Loading initial ramdisk ...'
# initrd /boot/initrd.img-6.12.86+deb13-amd64
}`}
          />

          <p className="text-muted-foreground">
            Ya que modificamos el archivo <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">grub.cfg</code> ahora podemos generar la imagen ISO ejecutable con el comando:
          </p> 

           <CommandExplainer
            title="haceImagen.sh"
            command="sh haceImagen.sh"
            output="etobon-cs@etoboncs-dell:~/Developer/Seguridad$ sh haceImage.sh 
xorriso 1.5.6 : RockRidge filesystem manipulator, libburnia project.

Drive current: -outdev 'stdio:ImagenLinux.iso'
Media current: stdio file, overwriteable
Media status : is blank
Media summary: 0 sessions, 0 data blocks, 0 data, 68.4g free
Added to ISO image: directory '/'='/tmp/grub.OjhCCO'
xorriso : UPDATE :       338 files added in 1 seconds
Added to ISO image: directory '/'='/home/etobon-cs/Developer/Seguridad/iso'
xorriso : UPDATE :       342 files added in 1 seconds
xorriso : NOTE : Copying to System Area: 512 bytes from file '/usr/lib/grub/i386-pc/boot_hybrid.img'
ISO image produced: 10974 sectors
Written to medium : 10974 sectors at LBA 0
Writing to 'stdio:ImagenLinux.iso' completed successfully."
            explanation="Ejecuta el script haceImagen.sh para generar la imagen ISO llamada ImagenLinux.iso utilizando grub-mkrescue con los archivos y configuraciones especificados."
          />



        {/* Virtual Box Environment */}
          <section className="space-y-4">
          <h2>Virtual Box</h2>
          <p className="text-muted-foreground">
            Probaremos la imagen ISO generada en un entorno de máquina virtual utilizando VirtualBox. 
            A contición se muestra un video de la ejecución de la máquina virtual arrancando desde la imagen ISO creada, mostrando el proceso de arranque y la pantalla de bienvenida del sistema operativo Linux mínimo. 
          </p> 
          </section>


      {/* Single video block */}
          <ContentBlock
            type="video"
            title="Arranque de la máquina virtual con la imagen ISO"
            src="./videos/sistema_minimo.mp4"
            isEmbed
            caption="Video demostrativo del arranque de la máquina virtual utilizando la imagen ISO generada con grub-mkrescue."
          />
      
 

        {/* Image Gallery */}
        <section className="space-y-2">

        <p className="text-muted-foreground">
            A continuación se presentan algunas imágenes donde se puede observar la configuración de la máquina virtual en VirtualBox, la estructura de directorios, el arranque del sistema operativo Linux mínimo.
          </p> 

          <ImageGallery images={GALLERY_IMAGES} title="" />
         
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

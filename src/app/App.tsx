import { BookOpen, User, GraduationCap, Calendar, FileText } from "lucide-react";
import { CodeBlock } from "./components/CodeBlock";
import { CommandExplainer } from "./components/CommandExplainer";
import { ImageGallery } from "./components/ImageGallery";
import { ContentBlock } from "./components/ContentBlock";
import * as React from 'react';


const GALLERY_IMAGES = [
  {
    url: "./images/Diagrama_red.jpg",
    caption: "Diagrama de red",
    author: "",
  },
  
];

const INFO = {
  subject: "Seguridad en Sistemas de información",
  subjectCode: "",
  student: "Edgar Tobón Sosa",
  studentId: "",
  teacher: "Luis Gerardo de la Fraga",
  date: "Miercoles 27 de Mayo, 2026",
  assignment: "Tarea 2: Una puerta y una máquina cliente en una red interna",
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
            El objetivo principal de la práctica es diseñar una topología de red con las siguientes características:

            <ul className="list-disc list-inside mt-2">
              <li>Una máquina puerta: Equipada con dos tarjetas de red, una configurada en modo NAT y otra en Red interna.</li>
              <li>Una máquina cliente: La cual solo cuenta con una tarjeta de red interna.</li>
            </ul>

          </p>
        </section>

        {/* BusyBox */}
        <section className="space-y-4">
          <h2>BusyBox</h2>
          <p className="text-muted-foreground leading-relaxed">
           Utilizamos BusyBox para nuestro sistema mínimo debido a su capacidad para proporcionar una amplia gama de utilidades de línea de comandos en un solo ejecutable compacto, lo que lo hace ideal para sistemas con recursos limitados. BusyBox incluye herramientas esenciales para la administración del sistema, la manipulación de archivos, la red y otras funciones básicas, lo que nos permite crear un entorno funcional y eficiente sin necesidad de instalar paquetes adicionales. Además, su compatibilidad con múltiples arquitecturas y su facilidad de integración lo convierten en una opción popular para sistemas embebidos y distribuciones Linux personalizadas.
          </p>

          <p className="text-muted-foreground leading-relaxed">
            Para realizar la configuración de BusyBox y realizar los cambios en la interfaz grafica es necesario ejecutar el siguiente comdando:
          </p>

          <CommandExplainer
            title="BusyBox Configuración"
            command="make menuconfig"
            output=""
            explanation="Ejecuta el comando make menuconfig para configurar las opciones de compilación de BusyBox, permitiendo seleccionar las utilidades y características que se incluirán en la imagen del sistema mínimo."
          />

          Ya que realizamos las configuraciones en nuestro BusyBox guardamos los cambios y proseguimos a ejecutar los siguientes comandos.

          <CommandExplainer
            title="BusyBox Configuración"
            command="make -j"
            output=""
            explanation="Realiza la compilación de BusyBox utilizando múltiples núcleos del procesador para acelerar el proceso, generando el ejecutable con las opciones configuradas previamente."
          />

          <CommandExplainer
            title="BusyBox Configuración"
            command="make install CONFIG_PREFIX=/home/etobon-cs/Developer/Seguridad/SMin"
            output=""
            explanation="Realiza la instalación de BusyBox en el directorio especificado por CONFIG_PREFIX, en este caso ./SMin, creando la estructura de directorios y copiando los archivos necesarios para el sistema mínimo."
          />

        </section>
   

        {/* ls */}

        <section className="space-y-4">
          <h2>Dependencias comando ls</h2>
          <p className="text-muted-foreground leading-relaxed">
            Ya que realizamos la instalación de BusyBox, el comando <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">ls</code> no funciona correctamente debido a que no se cuenta con las dependencias necesarias para su ejecución, por lo que necesitamos es copiar estas bibliotecas a nuestro sistema mínimo. 
            Para ello necesitamos identificar cuales son las dependencias requeridas por el comando, esto los sabremos ubicandos en la carpeta <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">bin</code> del sistema mímino y ejecutar el siguiente comando:
          </p>
        </section>

          <CommandExplainer
            title="Dependencias comando ls"
            command="ldd ls"
            output="linux-vdso.so.1 (0x00007fada5600000)
libm.so.6 => /lib/x86_64-linux-gnu/libm.so.6 (0x00007fada53fc000)
libresolv.so.2 => /lib/x86_64-linux-gnu/libresolv.so.2 (0x00007fada53ea000)
libc.so.6 => /lib/x86_64-linux-gnu/libc.so.6 (0x00007fada51f6000)
/lib64/ld-linux-x86-64.so.2 (0x00007fada5602000)"
            explanation="El comando ldd ls muestra las dependencias del comando ls, indicando que requiere las bibliotecas libm.so.6, libresolv.so.2, libc.so.6 y el cargador dinámico ld-linux-x86-64.so.2 para su ejecución correcta."
          />

          <p className="text-muted-foreground leading-relaxed">
            Ya que conocemos las dependencias del comando ls, hay que replicar como se encuentran en el sistema anfitrión, para ello se generaron las siguientes carpetas dentro del sistema mínimo:
            <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">lib/x86_64-linux-gnu</code> y <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">lib64</code>, posteriormente se copiaron las dependencias a cada carpeta respectivamente.
          </p>

          {/* Dev */}
        <section className="space-y-4">
          <h2>Directorio Dev</h2>
          <p className="text-muted-foreground leading-relaxed">
             Necesitamos crear el directorio <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">dev</code> dentro de nuestro sistema mínimo, este directorio es esencial para el funcionamiento del sistema operativo ya que contiene los archivos de dispositivo que permiten la comunicación con el hardware y otros recursos del sistema.
          </p>

          <p>
            Es necesario crear ciertos archivos dentro del directorio <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">dev</code> para ello se realizo el siguiente script que se encarga de generar los archivos de manera automatica. Este script valida
            que se ejecute con el usuario root y se almacene dentro del sistema mínimo.
          </p>
        </section>

                   {/* grub.cfg block */}
          <ContentBlock
            type="shell"
            title="genrate_devf.sh"
            caption=""
            code={`#!/bin/bash

DIRECTORIO="dev"

if [ "$EUID" -ne 0 ]; then
	echo "Error: Ejecuta el script en modo super usuario"
	exit 1
fi

if [ ! -d "$DIRECTORIO" ]; then
	echo "Error: Carpeta 'dev' no encontrada"
	exit 1
fi

echo "Limpiando la carptera dev..."
rm -rf dev/*

echo "Creando nodos de hardware esenciales (console, null, mem)"

mknod -m 644 dev/console c 5 1
mknod -m 666 dev/null c 1 3
mknod -m 644 dev/mem c 1 1

echo "Creando enlaces"
ln -s /proc/self/fd dev/fd
ln -s /proc/self/fd/0 dev/stdin
ln -s /proc/self/fd/1 dev/stdout
ln -s /proc/self/fd/2 dev/stderr

mknod -m 644 dev/tty c 5 0
mknod -m 644 dev/tty0 c 4 0
mknod -m 644 dev/tty1 c 4 1
mknod -m 644 dev/tty2 c 4 2
mknod -m 644 dev/tty3 c 4 3

echo "Archivos creados con exito"

ls -l dev
`}
          />
       


        {/* etc */}
        <section className="space-y-4">
          <h2>Directorio etc</h2>
          <p className="text-muted-foreground leading-relaxed">
              Para nuestra práctica copiaremos el contenido del directorio <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">etc</code> proporcionado en el curso, este directorio ya contiene los archivos necesarios para el funcionamineto del sistema mínimo. 
              Sin embargo es necesario realizar cambios para los siguientes archivos: 

              <ul className="list-disc list-inside mt-2">
                <li><code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">etc/group</code></li>
                <li><code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">etc/passwd</code></li>
                <li><code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">etc/rc.sh</code></li>
              </ul>
          </p>
        </section>      

        {/* etc/group */}
        <section className="space-y-4">
          <h2>group</h2>
          <p className="text-muted-foreground leading-relaxed">
           En este archivo es donde se encuentra la configuración de nuestros usuarios y grupos, es por esta razón que el cambio que se hizo
           fue cambiar el nombre de usuario a <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">edgar</code> con el grupo <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">1000</code>, esto con el fin de personalizar nuestro sistema mínimo.
          </p>
        </section>


        <CommandExplainer
            title="Archivo group"
            command="cat group"
            output="root:x:0:
daemon:x:1:
bin:x:2:
sys:x:3:
adm:x:4:
tty:x:5:
edgar:x:1000:"
            explanation="Retorna el contenido del archivo group, donde se puede observar la configuración de los grupos del sistema, incluyendo el usuario personalizado 'edgar' con el ID 1000."
          />       

          {/* etc/passwd */}
          <section className="space-y-4">
          <h2>passwd</h2>
          <p className="text-muted-foreground">
            La configuración del archivo <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">passwd</code> se modificó para cambiar el nombre de usuario a <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">edgar</code> con el ID de usuario 1000, esto con el fin de personalizar nuestro sistema mínimo y permitir la autenticación de este usuario en el sistema. 
            Otro cambió importante que se realizó fue que se asigno una nueva contraseña cifrada para el usuario root, esto se realizo con el comando <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">openssl passwd -6</code>, el cual genera una contraseña cifrada utilizando el algoritmo de hash SHA-512, proporcionando una mayor seguridad para la contraseña del usuario root en nuestro sistema mínimo.
          </p> 

          <CommandExplainer
            title="Archivo passwd"
            command="cat passwd"
            output="root:$6$6yGS10XK8N5mlNKW$dSbTFf11wzxP3NnM/VmEQlNUxQ71TAItZkKHFnu3b1/S7lpPFfvnL.RMt/NMkxyR9RIrihgZXAQt7VDj2lAK8.:0:0:root:/:/bin/ash
daemon::1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin::2:2:bin:/bin:/usr/sbin/nologin
edgar::1000:1000:Edgar Tobón Sosa,,,:/:/bin/ash"
            explanation="La salida del comando cat passwd muestra el contenido del archivo passwd, donde se puede observar la configuración de los usuarios del sistema, incluyendo el usuario 'edgar' con el ID 1000 y la contraseña cifrada para el usuario root. También se puede observar el shell /bin/ash ya que este es compatible con BusyBox."
          />  

          </section>

        {/* rc.sh */}
         <section className="space-y-4">
          <h2>rc.sh</h2>
          <p className="text-muted-foreground">            
            El archivo <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">rc.sh</code> es un script de inicio que se ejecuta durante el proceso de arranque del sistema mínimo, este script se encarga de configurar el entorno del sistema, iniciar servicios esenciales y preparar el sistema para su uso. 
            Los cambios que realizamos en este archivo tuvieron como objetivo de implementar las librerias de virtio dentro del sistema mínimo. Estas librerias son las siguientes: 

            <ul className="list-disc list-inside mt-2">
              <li><code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">/sbin/insmod failover.ko</code></li>
              <li><code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">/sbin/insmod net_failover.ko</code></li>
              <li><code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">/sbin/insmod virtio_net.ko</code></li>
            </ul>
          </p> 

          <p className="text-muted-foreground">
             Estos archivos los guardaremos dentro de la siguiente ruta de nuestro sistema mínimo <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">lib/modules/6.12.88+deb13-amd64</code>.
             Para Debian 13 algunas de las librerias de virtio ya vienen incluidas en el kernel, sin embargo es necesario agregar las librerias de failover y net_failover para que la máquina cliente pueda tener acceso a internet a través de la máquina puerta.
          </p>
          </section>


          {/* grub.cfg */}
          <section className="space-y-4">
          <h2>grub.cfg</h2>
          <p className="text-muted-foreground">
            Antes de generar la imagen ISO es necesario configurar el gestor de arranque GRUB. El archivo de configuración de GRUB, llamado <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">grub.cfg</code> el cual tendra la siguiente contenido:
          </p> 
          </section>


  <CommandExplainer
            title="grub.cfg"
            command="cat grub.cfg"
            output="#
# DO NOT EDIT THIS FILE
#
# It is automatically generated by grub-mkconfig using templates
# from /etc/grub.d and settings from /etc/default/grub
#

menuentry 'Mi Sistema Minimo' {

		echo	'Loading Linux 6.12.88+deb13-amd64 ...'
		linux	/boot/vmlinuz-6.12.88+deb13-amd64 root=/dev/mem ro  quiet
		# echo	'Loading initial ramdisk ...'
		initrd	/boot/imagen.cpio.gz
}"
            explanation="La salida del comando cat grub.cfg muestra el contenido del archivo grub.cfg, donde se puede observar la configuración del gestor de arranque GRUB para el sistema mínimo, incluyendo la entrada de menú 'Mi Sistema Minimo' que carga el kernel Linux 6.12.88+deb13-amd64 y el initrd imagen.cpio.gz."
          />  

           {/* Imagen ISO*/}
          <section className="space-y-4">
          <h2>Imagen ISO</h2>
          <p className="text-muted-foreground">
            Para generar las imagenes ISO para cada máquina se generaron dos scripts, uno para la máquina Puerta y otra para la máquina Cliente, estos scripts se encargan de generar la imagen ISO utilizando el comando grub-mkrescue, el cual crea una imagen ISO de arranque a partir de los archivos y configuraciones especificados.
          </p> 
          </section>

          <CommandExplainer
            title="grub.cfg Puerta"
            command="cat grub.cfg ."
            output="cd SMinPuerta
sudo find . -print |cpio -o -v -H newc > ../imagen.cpio
cd ..

rm -f ./iso/boot/imagen.cpio.gz
mv imagen.cpio iso/boot
gzip ./iso/boot/imagen.cpio

rm -f ImagenLinux.iso
grub-mkrescue -o ImagenPuerta.iso -d /usr/lib/grub/i386-pc iso
echo Ok!"
            explanation="El comando cat grub.cfg muestra el contenido del archivo grub.cfg, el cual contiene la configuración del gestor de arranque GRUB para la máquina puerta."
          />  

              <CommandExplainer
            title="grub.cfg Cliente"
            command="cat grub.cfg ."
            output="cd SMinCliente
sudo find . -print |cpio -o -v -H newc > ../imagen.cpio
cd ..

rm -f ./iso/boot/imagen.cpio.gz
mv imagen.cpio iso/boot
gzip ./iso/boot/imagen.cpio

rm -f ImagenLinux.iso
grub-mkrescue -o ImagenCliente.iso -d /usr/lib/grub/i386-pc iso
echo Ok"
            explanation="El comando cat grub.cfg muestra el contenido del archivo grub.cfg, el cual contiene la configuración del gestor de arranque GRUB para la máquina cliente."
          /> 

          

   {/* Ejecutando el SMin */}
          <ContentBlock
            type="video"
            title="Arranque de la máquina virtual con la imagen ISOPuerta "
            src="./videos/sistema_minimo.mp4"
            isEmbed
            caption="Video demostrativo del arranque de la máquina virtual utilizando la imagen ISO de la máquina puerta con BusyBox, mostrando el proceso de arranque y la pantalla de bienvenida del sistema operativo Linux mínimo."
          />

         



        {/* Configuración de Red */}
          <section className="space-y-4">
          <h2>Configuración de Red Puerta</h2>
          <p className="text-muted-foreground">
            Para la configuración de la red de la máquina puerta, se utilizó el archivo <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">rc.sh</code>. La maquina puerta cuenta con dos interfaces de red, una configurada en modo NAT y otra en Red interna.:
          </p> 
          </section>


  <ContentBlock
            type="shell"
            title="rc.sh Puerta"
            caption=""
            code={`#!/bin/sh

echo "Hola este 27 de mayo de 2026!"
echo "Sistema minimo Puerta"
echo "Ok!"

export LD_LIBRARY_PATH=/lib/x86_64-linux-gnu:/lib

mount -t proc /proc proc

# Para configurar el teclado en español
loadkmap < /etc/esbin.map

# Instalamos los módulos para usar la red
echo "Instalando modulos de red..."
cd lib/modules/6.12.88+deb13-amd64/

#/sbin/insmod virtio.ko
#/sbin/insmod virtio_ring.ko
/sbin/insmod failover.ko
/sbin/insmod net_failover.ko
/sbin/insmod virtio_net.ko
#/sbin/insmod virtio_pci.ko

# eth0
ip link set lo up
ip link set eth0 up
ip addr add 10.0.2.11/24 dev eth0
ip route add default via 10.0.2.2

# eth1
ip link set eth1 up
ip addr add 192.168.1.10/24 dev eth1`}
          />


<section className="space-y-4">
          <h2>Configuración de Red Cliente</h2>
          <p className="text-muted-foreground">
            Para la configuración de la red de la máquina Cliente, se utilizó el archivo <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">rc.sh</code>. La maquina cliente solo cuenta con una tarjeta de red interna, por lo que se configuró con la siguiente dirección IP <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">192.168.1.4/24</code>:
          </p> 
          </section>


  <ContentBlock
            type="shell"
            title="rc.sh Cliente"
            caption=""
            code={`#!/bin/sh

echo "Hola este 27 de mayo de 2026!"
echo "El sistema mínimo Cliente está inicializado"
echo "Ok!"

export LD_LIBRARY_PATH=/lib/x86_64-linux-gnu:/lib

mount -t proc /proc proc

# Para configurar el teclado en español
loadkmap < /etc/esbin.map

# Instalamos los módulos para usar la red
echo "Instalando modulos de red..."
cd lib/modules/6.12.88+deb13-amd64/

#/sbin/insmod virtio.ko
#/sbin/insmod virtio_ring.ko
/sbin/insmod failover.ko
/sbin/insmod net_failover.ko
/sbin/insmod virtio_net.ko
#/sbin/insmod virtio_pci.ko

# Configuramos las tarjetas de red
ip link set lo up
ip link set eth0 up
ip addr add 192.168.1.4/24 dev eth0
ip route add default via 192.168.1.10 `}
          />


<section className="space-y-4">
          <h2>Pruebas</h2>
          <p className="text-muted-foreground">
            El siguiente video muestra las pruebas de ping entre la máquina cliente y la máquina puerta, donde se puede observar que la máquina cliente tiene conectividad con la máquina puerta a través de la red interna. 
            Al igual se muestra como la máquina puerta puede resolver nombres como 'google.com' o 'www.cinvestav.mx'.
          </p> 
          </section>

   {/* Ejecutando el SMin */}
          <ContentBlock
            type="video"
            title="Arranque de la máquina virtual con la imagen ISOPuerta "
            src="./videos/Pruebas.mp4"
            isEmbed
            caption="Video demostrativo de las pruebas de conectividad entre la máquina cliente y la máquina puerta, mostrando el resultado del comando ping y la resolución de nombres desde la máquina puerta."
          />
 

        {/* Image Gallery */}
        <section className="space-y-2">

        <p className="text-muted-foreground">
          A continuación se presenta un diagrama de la topología de red implementada.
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

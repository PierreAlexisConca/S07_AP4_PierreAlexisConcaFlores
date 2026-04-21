import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
 nombre: string = '';
 email: string = '';
 mensaje: string = '';




 enviar() {
    if (!this.nombre.trim() || !this.email.trim() || !this.mensaje.trim()) {
      alert('Por favor, completa todos los campos.');
      return;
    }
    if (!this.validarEmail(this.email)) {
      alert('Por favor, ingresa un correo electrónico válido.');
      return;
    }
    alert('¡Mensaje enviado correctamente!');
    // Limpiar el formulario
    this.nombre = '';
    this.email = '';
    this.mensaje = '';
  }

  validarEmail(email: string): boolean {
    // Validación simple de email
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  }
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-courses',
  standalone: false,
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  games = [
    { name: 'Elden Ring', description: 'Acción y aventura en un mundo abierto.' },
    { name: 'The Legend of Zelda: Tears of the Kingdom', description: 'Explora y resuelve acertijos en Hyrule.' },
    { name: 'God of War: Ragnarok', description: 'Épica mitológica y combate intenso.' }
  ];
}


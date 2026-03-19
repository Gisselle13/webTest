import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-noticias',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './noticias.component.html',
  styleUrls: ['./noticias.component.css']
})
export class NoticiasComponent {
  noticias = [
    {
      titulo: 'VIDEO ¡Impresionante! Captan momento justo en el que empieza incendio en refinería',
      descripcion: 'Un video muestra el instante exacto en que inicia un incendio en una refinería, causando gran impacto.'
    },
    {
      titulo: 'Policía de León detiene a hombre tras reporte de violencia familiar',
      descripcion: 'La policía de León actuó tras recibir un reporte de violencia familiar, logrando la detención del responsable.'
    },
    {
      titulo: '¿Indirecta? “No estamos a la altura del club”: ‘Gato’ García',
      descripcion: 'El jugador Gato García reconoce que el equipo no está a la altura del club y de su afición.'
    },
    {
      titulo: '¡Eran dos toneladas de basura! Bomberos de León sofocan incendio en Balcones de la Joya',
      descripcion: 'Bomberos de León lograron sofocar un incendio en Balcones de la Joya, donde se encontraron dos toneladas de basura.'
    },
    {
      titulo: 'Joven ataca a familia con cuchillo y mientras huía, lo atropellan ¡y lo matan!',
      descripcion: 'Un joven atacó a una familia con cuchillo y, al intentar huir, fue atropellado y perdió la vida.'
    }
  ];
}

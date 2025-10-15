import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InputTextFloatlabelDemo } from "./buscador/buscador.component";
import { KeyFilterPresetsDemo } from "./entrada/entrada.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InputTextFloatlabelDemo, KeyFilterPresetsDemo,],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'nuevo_pro';
}

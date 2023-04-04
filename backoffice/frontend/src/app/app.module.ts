import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
import {AppComponent} from './app.component';
import {AppRoutingModule} from './app.routing';
import {ViewModule} from './view/view.module';
import {NgxPermissionsModule} from 'ngx-permissions';
import {FormsModule} from '@angular/forms';
import {CommonComponent} from "./components/common/common.component";
import {HttpClientModule} from "@angular/common/http";

@NgModule({
  declarations: [
    AppComponent,
    CommonComponent
  ],
  imports: [
    AppRoutingModule,
    NgxPermissionsModule.forRoot(),
    BrowserModule,
    ViewModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}

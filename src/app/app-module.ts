import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Courses } from './components/courses/courses';
import { Benefits } from './components/benefits/benefits';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';

import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [App, Header, Hero, Courses, Benefits, Contact, Footer],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}

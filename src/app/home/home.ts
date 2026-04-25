import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  
form: FormGroup;
 constructor(private fb: FormBuilder) {
  this.form = this.fb.group({
    country: ['', Validators.required],
    city: [{ value: '', disabled: true }, Validators.required],
    fullbody: ['', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(500)
    ]]
  });}

  countries = [
    { id: 1, name: 'საქართველო' },
    { id: 2, name: 'საფრანგეთი' }
  ];

  cities = [
    { id: 10, name: 'თბილისი', country: 1 },
    { id: 11, name: 'ბათუმი', country: 1 },
    { id: 20, name: 'პარიზი', country: 2 },
    { id: 21, name: 'ლიონი', country: 2 }
  ];

  filteredCities: any[] = [];
  submittedData: any = null;

  

  onCountryChange() {
    const countryId = this.form.value.country;

    this.filteredCities = this.cities.filter(c => c.country == countryId);

    this.form.get('city')?.enable();
    this.form.get('city')?.reset();
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const data = this.form.value;

    const country = this.countries.find(c => c.id == data.country);
    const city = this.cities.find(c => c.id == data.city);

    this.submittedData = {
      ...data,
      countryName: country?.name,
      cityName: city?.name
    };
  }
}
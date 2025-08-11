import { Component } from '@angular/core';
import { Card } from '../../common/card/card';

@Component({
  selector: 'app-district',
  imports: [Card],
  templateUrl: './district.html',
  styleUrl: './district.css'
})
export class District {
  district=[
    {
      id:1,
      title:"Thiruvananthapuram",
      desk:"Capital city with historic temples and government institutions.",
      imglink:"k1.webp"
    },
    {
      id:2,
      title:"Kollam",
      desk:"Ancient port town known for cashews and backwaters.",
      imglink:"k2.jpg"
    },
    {
      id:3,
      title:"Pathanamthitta",
      desk:"Known for Sabarimala temple and religious tourism.",
      imglink:"k3.jpg"
    },
    {
      id:4,
      title:"Alappuzha",
      desk:"Venice of the East, famous for backwaters and houseboats.",
      imglink:"k4.jpg"
    },
    {
      id:5,
      title:"Kottayam",
      desk:"Known for literacy, rubber plantations, and publishing.",
      imglink:"k5.webp"
    },
    {
      id:6,
      title:"Idukki",
      desk:"Mountainous district with dams, forests, and spice plantations.",
      imglink:"k6.avif"
    },
    {
      id:7,
      title:"Ernakulam",
      desk:"Commercial hub with Kochi, a major port city.",
      imglink:"k7.webp"
    },
    {
      id:8,
      title:"Thrissur",
      desk:"Cultural capital, home to Thrissur Pooram and temples.",
      imglink:"k8.webp"
    },
    {
      id:9,
      title:"Palakkad",
      desk:"Known as the gateway to Kerala and for paddy fields.",
      imglink:"k9.jpg"
    },
    {
      id:10,
      title:"Malappuram",
      desk:"A cultural hub and center of Islamic education.",
      imglink:"k10.jpg"
    },
    {
      id:11,
      title:"Kozhikode – ",
      desk:"Historic port city, once known as the City of Spices.",
      imglink:"k11.jpg"
    },
    {
      id:12,
      title:"Wayanad",
      desk:"Hill district with forests, wildlife, and tribal culture.",
      imglink:"k12.jpg"
    },
    {
      id:13,
      title:"Kannur",
      desk:"Famous for Theyyam rituals and handloom industry.",
      imglink:"k13.jpg"
    },
    {
      id:14,
      title:"Kasaragod",
      desk:"Northernmost district, known for its linguistic diversity and Bekal Fort.",
      imglink:"k14.webp"
    },
  ]


}

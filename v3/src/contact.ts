import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { officeMap, publicContent } from "./public-content";

@Component({
  selector: "cec-contact-page",
  imports: [RouterLink],
  templateUrl: "./contact.html",
})
export class ContactPage {
  protected readonly contact = publicContent.contact;
  protected readonly services = ["Plan & investigate", "Design & deliver", "Operate & evolve"];
  protected readonly officeMap = officeMap;

  protected phoneHref(phone: string): string {
    return "tel:" + phone.replace(/[^+0-9]/g, "");
  }
}

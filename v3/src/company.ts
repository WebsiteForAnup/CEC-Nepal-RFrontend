import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { publicContent } from "./public-content";

@Component({
  selector: "cec-company",
  imports: [RouterLink],
  templateUrl: "./company.html",
})
export class CompanyPage {
  protected readonly content = publicContent;
}

import { Component, OnInit } from '@angular/core';
import { CompanyData } from '../../../model/CompanyData';
import { CompanyService } from '../../../services/Company.service';
import { first } from 'rxjs';

@Component({
  selector: 'fqc-list-companies',
  templateUrl: './list-companies.component.html',
  styleUrls: ['./list-companies.component.less']
})
export class ListCompaniesComponent implements OnInit {
  companyList: CompanyData[];

  constructor(private readonly companyService: CompanyService) {
  }

  ngOnInit(): void {
    this.refreshCompaniesList();
  }

  private refreshCompaniesList(): void {
    this.companyService
      .listCompanies()
      .pipe(first())
      .subscribe((result: CompanyData[]) => {
        this.companyList = result;

        // Iterate over each company to calculate the used quota
        this.companyList.forEach(company => {
          this.companyService
            .calculateUsedQuota(company.companyId)
            .pipe(first())
            .subscribe((data: { usedQuota: number }) => {
              // Extract usedQuota from the received object
              const usedQuota = data.usedQuota;
              // Add the calculated used quota to the company object
              company.usedQuota = usedQuota;
            });
        });
      });
  }
}

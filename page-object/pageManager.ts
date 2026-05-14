import { Page } from "@playwright/test";
import { NavigationPage } from '../page-object/navigationPage';
import { SignUpModal } from '../page-object/signUpModal';
import { HomePage } from '../page-object/homePage';
import { CasinoPage } from '../page-object/casinoPage';

export class PageManager{

    private readonly page: Page;
    private readonly navigationPage: NavigationPage;
    private readonly signUpModal: SignUpModal;
    private readonly homePage: HomePage;
    private readonly casinoPage: CasinoPage;

    constructor(page: Page){
        this.page = page;
        this.navigationPage = new NavigationPage(this.page);
        this.signUpModal = new SignUpModal(this.page);
        this.homePage = new HomePage(this.page);
        this.casinoPage = new CasinoPage(this.page);
    }

    navigateTo(){
        return this.navigationPage;
    }

    onSignUpModal(){
        return this.signUpModal;
    }

    onHomePage(){
        return this.homePage;
    }

    onCasinoPage(){
        return this.casinoPage;
    }
}

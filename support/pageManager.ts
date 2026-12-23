import type { APIResponse, BrowserContext, Page } from "playwright";
import { AutomationExercisePage } from "../src/pages/AutomationExercisePage";
import { AuthPage } from "../src/pages/AuthPage";
import { ProductsPage } from "../src/pages/ProductsPage";
import { CartPage } from "../src/pages/CartPage";
import { CheckoutPage } from "../src/pages/CheckoutPage";
import { ContactPage } from "../src/pages/ContactPage";
import { createAutomationExerciseUser, type AutomationExerciseUser } from "../src/data/automationExerciseTestData";

export class PageManager {
  private _automationExercisePage: AutomationExercisePage | undefined;
  private _authPage: AuthPage | undefined;
  private _productsPage: ProductsPage | undefined;
  private _cartPage: CartPage | undefined;
  private _checkoutPage: CheckoutPage | undefined;
  private _contactPage: ContactPage | undefined;
  readonly testUser: AutomationExerciseUser = createAutomationExerciseUser();
  productIndex = 0;
  searchTerm = "dress";
  selectedCategoryId = "";
  selectedBrand = "";
  invoiceFileName = "";
  registeredAccount = false;
  accountDeleted = false;
  apiAccountCreated = false;
  apiResponse: APIResponse | undefined;
  apiResponseBody: unknown;
  apiResponseText = "";
  apiAccessToken = "";
  apiRefreshToken = "";
  testCase = "";

  constructor(
    readonly context: BrowserContext,
    readonly page: Page
  ) {}

  get automationExercisePage(): AutomationExercisePage {
    return this._automationExercisePage ??= new AutomationExercisePage(this.page);
  }

  get authPage(): AuthPage {
    return this._authPage ??= new AuthPage(this.page);
  }

  get productsPage(): ProductsPage {
    return this._productsPage ??= new ProductsPage(this.page);
  }

  get cartPage(): CartPage {
    return this._cartPage ??= new CartPage(this.page);
  }

  get checkoutPage(): CheckoutPage {
    return this._checkoutPage ??= new CheckoutPage(this.page);
  }

  get contactPage(): ContactPage {
    return this._contactPage ??= new ContactPage(this.page);
  }
}

import {test, expect} from "@playwright/test";
const {email, password, wrongEmail, wrongPassword} = require("../user");

test("Succesfull authorization", async ({page}) => {
  await page.goto("https://netology.ru/?modal=sign_in");
  await page.getByText("Другие способы входа").click();
  await page.getByText("Войти по почте").click();
  await page.getByPlaceholder("Email").fill(email);
  await page.getByPlaceholder("Пароль").fill(password);
  await page.getByTestId("login-submit-btn").click();

  const expected1 = page.getByText("Моё обучение");
  const expected2 = page
    .locator("[data-testid='advanced-iframe']")
    .contentFrame()
    .getByText("SmartCaptcha");
  try {
    await expect(expected1).toBeVisible({timeout: 10000});
  } catch {
    await expect(expected2).toBeVisible({timeout: 15000});
  }
});

test("Unsuccesfull authorization with wrong email", async ({page}) => {
  await page.goto("https://netology.ru/?modal=sign_in");
  await page.getByText("Другие способы входа").click();
  await page.getByText("Войти по почте").click();
  await page.getByPlaceholder("Email").fill(wrongEmail);
  await page.getByPlaceholder("Пароль").fill(password);

  await expect(page.getByText("Неверный email")).toBeVisible();
});

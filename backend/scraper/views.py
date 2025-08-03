from django.http import JsonResponse
import requests
from bs4 import BeautifulSoup
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager


def scrape_data(request):
    try:
        # Prva stranica: OLX vozila
        url1 = 'https://olx.ba/vozila'
        response1 = requests.get(url1)

        data1 = []
        if response1.status_code == 200:
            soup1 = BeautifulSoup(response1.text, 'html.parser')

            listings1 = soup1.find_all('div', class_='sm:p-sm sm:flex sm:flex-col sm:justify-between sm:items-start p-sm content-wrap bg-white bg-sponsored')

            for listing in listings1:
                title_tag = listing.find('h1', class_='main-heading normal-heading')
                title = title_tag.get_text(strip=True) if title_tag else 'N/A'

                price_tag = listing.find('span', class_='smaller')
                price = price_tag.get_text(strip=True) if price_tag else 'N/A'

                mileage_tags = listing.find_all('span', class_='standard-tag')
                mileage = mileage_tags[1].get_text(strip=True) if len(mileage_tags) > 1 else 'N/A'

                image_tag = listing.find('img', class_='listing-image-main')
                image = image_tag['src'] if image_tag else 'N/A'

                data1.append({
                    'title': title,
                    'price': price,
                    'mileage': mileage,
                    'image': image
                })


            # Selenium preuzimanje stranice autobum.ba

                # Koristi webdriver_manager za automatsko instaliranje odgovarajućeg ChromeDriver-a
                driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))

                # Otvori URL
                driver.get(
                    'https://autobum.ba/rezultati-pretrage/articles?perPage=15&page=1&filters=%5B%7B%22field%22%3A%22category_id%22%2C%22type%22%3A%22eq%22%2C%22value%22%3A1%7D%5D')

                # Parsiraj stranicu
                soup = BeautifulSoup(driver.page_source, 'html.parser')
                driver.quit()

            data2 = []

            # Parsiranje artikala iz HTML strukture
            articles = soup.find_all('article',
                                     class_='flex flex-col rounded-[3px] h-[550px] sm:h-[417px] lg:h-[600px] transition-all shadow-[0px_4px_10px_rgba(244,67,54,0.08)] opacity-100')

            for article in articles:
                # Naslov vozila
                title_tag = article.find('h2',
                                         class_='h-full flex-1 font-semibold text-text-title max-w-full max-h-[48px] overflow-hidden break-words sm:pb-0')
                title = title_tag.get_text(strip=True) if title_tag else 'N/A'

                # Cena
                price_tag = article.find('span', class_='font-semibold text-[18px] sm:text-sm sm:pb-2')
                price = price_tag.get_text(strip=True) if price_tag else 'N/A'

                # Slika vozila
                image_tag = article.find('img', alt='article-image')
                image = image_tag['src'] if image_tag else 'N/A'

                # Lokacija
                location_tag = article.find('span', class_='sm:text-xs sm:truncate')
                location = location_tag.get_text(strip=True) if location_tag else 'N/A'

                # Kilometraža
                mileage_tag = article.find('span', string=lambda text: 'km' in text)
                mileage = mileage_tag.get_text(strip=True) if mileage_tag else 'N/A'

                # Dodavanje podataka u listu
                data2.append({
                    'title': title,
                    'price': price,
                    'image': image,
                    'location': location,
                    'mileage': mileage
                })

        # Kombinovanje podataka sa obe stranice
        combined_data = {
            'vozila': data1,
            'autobum': data2
        }

        WebDriverWait(driver, 10).until(
            EC.presence_of_all_elements_located((By.CLASS_NAME, 'flex flex-col rounded-[3px] h-[550px]'))
        )

        return JsonResponse({'data': combined_data})

    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)
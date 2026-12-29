'use strict';

/* ====================
    Лабораторная работа №13. Вариант 12 (базовый).
    Намеренная ошибка: неверный родитель при добавлении элемента.
    =================== */

const deviceList = document.getElementById('device-list');
const deviceForm = document.getElementById('device-form');
const deviceNameInput = document.getElementById('device-name');
const hintEl = document.getElementById('hint');

function addDevice(event) {
    event.preventDefault();

    const name = deviceNameInput.value.trim();
    if (!name) {
        hintEl.textContent = 'Введите название устройства.';
        return;
    }

    const item = document.createElement('li');
    item.className = 'device-list__item';
    item.textContent = name;

    // ОШИБКА: элемент добавляется в body, а не в список device-list
    document.body.appendChild(item);

    deviceNameInput.value = '';
    hintEl.textContent = `Устройство «${name}» добавлено.`;
}

deviceForm.addEventListener('submit', addDevice);

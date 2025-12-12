class FinalGrade extends Grade {
    #isAutomatic;

    constructor(value, subject, isAutomatic) {
        super(value, subject);
        this.#isAutomatic = isAutomatic;
    }

    get isAutomatic() {
        return this.#isAutomatic;
    }
    
    set isAutomatic(newStatus) {
        this.#isAutomatic = newStatus;
    }

    show() {
        console.log(`Итоговая оценка по предмету "${this.subject}": ${this.value}. Сдано: ${this.isPassed}. Автомат: ${this.#isAutomatic}`);
    }

    copy() {
        return this;
    }

    static clone(existingFinalGrade) {
        return new FinalGrade(existingFinalGrade.value, existingFinalGrade.subject, existingFinalGrade.isAutomatic);
    }
}
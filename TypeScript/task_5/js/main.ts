// Création de l'interface MajorCredits
interface MajorCredits {
    credits: number;
    readonly __brand: 'MajorCredits';
}


// Création de l'interface MinorCredits
interface MinorCredits {
    credits: number;
    readonly __brand: 'MinorCredits';
}


// Déclaration de le fonction sumMajorCredits
function sumMajorCredits(subject1: MajorCredits, subject2: MajorCredits): MajorCredits {
    return {
        credits: subject1.credits + subject2.credits,
        __brand: 'MajorCredits'
    }
}

// Déclaration de la fonction sumMinorCredits
function sumMinorCredits(subject1: MinorCredits, subject2: MinorCredits): MinorCredits {
    return {
        credits: subject1.credits + subject2.credits,
        __brand: 'MinorCredits'
    }
}
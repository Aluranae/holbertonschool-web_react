// Création du namespace Subjects et de la classe Subject
namespace Subjects {
    export class Subject{
        teacher: Teacher;

        setTeacher(teacher: Teacher) {
            this.teacher = teacher;
        }
    }
}
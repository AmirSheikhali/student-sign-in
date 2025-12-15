import { defineStore } from "pinia"
import {ref,computed} from 'vue'

export const useStudentStore = defineStore('students',()=>{

const studentList = ref([
   {name: 'A. Student', starID: 'aa123aa', present:false} ,
    {name: 'B. Student', starID: 'bb123bb', present:false}

])
const mostReceentStudent = ref ({}) // this will be an empty object

function addNewStudent(student) {
    studentList.value.push(student)

}

function deleteStudent(studentToDelete){
    studentList.value = studentList.value.filter((student) =>{
        return studentToDelete != student
    }
)
}
mostReceentStudent.value = {} // this will reset the recent message

function arrivedOrLeft (student) {
    mostReceentStudent.value=student
}
const studentCount = computed (() =>{
    return studentList.value.length
})

const sortedStudents = computed (() =>{
    return studentList.value.toSorted((s1,s2)=>{
        return s1.name.localeCompare(s2.name)
    })

})

 return {
    // the reactive data
    studentList,
    mostReceentStudent,

    //functions
    addNewStudent,
    deleteStudent,
    arrivedOrLeft,

    /// these are computed properties 
    studentCount,
    sortedStudents


 }   
})
import { Component, OnInit, signal } from '@angular/core';
import { ChatComposer } from "../components/chat-composer/chat-composer";
import { ChatMessage } from "../components/chat-message/chat-message";
import { ChatHeader } from "../components/chat-header/chat-header";
import { Api } from '../api';
import { provideHttpClient } from '@angular/common/http';
import { Parser, Generator } from 'sparqljs';

@Component({
  selector: 'app-chat-dashboard',
  imports: [ChatComposer, ChatMessage, ChatHeader],
  templateUrl: './chat-dashboard.html',
  styleUrl: './chat-dashboard.scss',
})
export class ChatDashboard implements OnInit {
  msg = message;
  messages: any = []
  isThinking = signal(false)

  constructor(private api: Api){}

  darkMode(){
     const btn = document.getElementById('themeToggle');
     document.getElementById('body')?.classList.toggle('dark');
     btn!.textContent = document.body.classList.contains('dark') ? '☀️ Light' : '🌙 Dark';
  }

    ngOnInit(): void {
       const {query} = this.msg
       this.messages.push({data: this.format(query), direction: "in"})
    }


  onSend(value: string){
    this.isThinking.update(() => true);
    this.api.sendMessage(value).subscribe(res => {
      const {query} = res;
      this.isThinking.update(() => false);
      this.messages.push({data: this.format(query), direction: "in"})
      
    })
  }

  format(query: string) {
     const parser = new Parser();
     const generator = new Generator({});
     const ast = parser.parse(query);
     return  generator.stringify(ast);
  }
}


const message = {
    "question": "give me list of rejected papers",
    "extracted": {
        "classes": [
            "Paper"
        ],
        "objectProperties": [],
        "dataTypeProperties": [],
        "literals": []
    },
    "matches": {
        "Paper": [
            {
                "label": "Paper",
                "uri": "http://cmt#Paper",
                "type": "Class",
                "name": "Class",
                "payload": {
                    "type": "Class",
                    "uri": "http://cmt#Paper",
                    "name": "Paper",
                    "label": "Paper",
                    "source": "cmt"
                },
                "score": 0.5937533
            },
            {
                "label": "Paper",
                "uri": "http://ekaw#Paper",
                "type": "Class",
                "name": "Class",
                "payload": {
                    "type": "Class",
                    "uri": "http://ekaw#Paper",
                    "name": "Paper",
                    "label": "Paper",
                    "source": "cmt"
                },
                "score": 0.5937533
            },
            {
                "label": "PaperAbstract",
                "uri": "http://cmt#PaperAbstract",
                "type": "Class",
                "name": "Class",
                "payload": {
                    "type": "Class",
                    "uri": "http://cmt#PaperAbstract",
                    "name": "PaperAbstract",
                    "label": "PaperAbstract",
                    "source": "cmt"
                },
                "score": 0.4890914
            },
            {
                "label": "paperPresentedAs",
                "uri": "http://ekaw#paperPresentedAs",
                "type": "ObjectProperty",
                "name": "ObjectProperty",
                "payload": {
                    "type": "ObjectProperty",
                    "name": "paperPresentedAs",
                    "uri": "http://ekaw#paperPresentedAs",
                    "label": "paperPresentedAs",
                    "domain": "Ne2022a953eb142f4b98537d1b82d7f51",
                    "range": "Individual_Presentation",
                    "domainUri": "Ne2022a953eb142f4b98537d1b82d7f51",
                    "rangeUri": "http://ekaw#Individual_Presentation",
                    "source": "cmt"
                },
                "score": 0.47426346
            },
            {
                "label": "Poster_Paper",
                "uri": "http://ekaw#Poster_Paper",
                "type": "Class",
                "name": "Class",
                "payload": {
                    "type": "Class",
                    "uri": "http://ekaw#Poster_Paper",
                    "name": "Poster_Paper",
                    "label": "Poster_Paper",
                    "source": "cmt"
                },
                "score": 0.46919143
            }
        ]
    },
    "context_filtered_matches": {
        "Paper": [
            {
                "label": "Paper",
                "uri": "http://cmt#Paper",
                "type": "Class",
                "name": "Class",
                "payload": {
                    "type": "Class",
                    "uri": "http://cmt#Paper",
                    "name": "Paper",
                    "label": "Paper",
                    "source": "cmt"
                },
                "score": 0.5937533
            },
            {
                "label": "Paper",
                "uri": "http://ekaw#Paper",
                "type": "Class",
                "name": "Class",
                "payload": {
                    "type": "Class",
                    "uri": "http://ekaw#Paper",
                    "name": "Paper",
                    "label": "Paper",
                    "source": "cmt"
                },
                "score": 0.5937533
            },
            {
                "label": "Poster_Paper",
                "uri": "http://ekaw#Poster_Paper",
                "type": "Class",
                "name": "Class",
                "payload": {
                    "type": "Class",
                    "uri": "http://ekaw#Poster_Paper",
                    "name": "Poster_Paper",
                    "label": "Poster_Paper",
                    "source": "cmt"
                },
                "score": 0.46919143
            }
        ]
    },
    "context_removed_matches": {
        "Paper": [
            {
                "label": "PaperAbstract",
                "uri": "http://cmt#PaperAbstract",
                "type": "Class",
                "name": "Class",
                "payload": {
                    "type": "Class",
                    "uri": "http://cmt#PaperAbstract",
                    "name": "PaperAbstract",
                    "label": "PaperAbstract",
                    "source": "cmt"
                },
                "score": 0.4890914
            },
            {
                "label": "paperPresentedAs",
                "uri": "http://ekaw#paperPresentedAs",
                "type": "ObjectProperty",
                "name": "ObjectProperty",
                "payload": {
                    "type": "ObjectProperty",
                    "name": "paperPresentedAs",
                    "uri": "http://ekaw#paperPresentedAs",
                    "label": "paperPresentedAs",
                    "domain": "Ne2022a953eb142f4b98537d1b82d7f51",
                    "range": "Individual_Presentation",
                    "domainUri": "Ne2022a953eb142f4b98537d1b82d7f51",
                    "rangeUri": "http://ekaw#Individual_Presentation",
                    "source": "cmt"
                },
                "score": 0.47426346
            }
        ]
    },
    "top_sources": {
        "cmt": 2.62005289
    },
    "class_paths": [
        {
            "class": "http://cmt#Paper",
            "source": "cmt",
            "outgoing": [
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasDecision",
                        "http://cmt#Decision"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByReviewer",
                        "http://cmt#Reviewer"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#hasConflictOfInterest",
                        "http://cmt#Document"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#memberOfConference",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#assignedByAdministrator",
                        "http://cmt#Administrator"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#adjustBid",
                        "http://cmt#Bid"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#readPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#hasBeenAssigned",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#writeReview",
                        "http://cmt#Review"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#assignExternalReviewer",
                        "http://cmt#ExternalReviewer"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasCo-author",
                        "http://cmt#Co-author"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasCo-author",
                        "http://cmt#Co-author"
                    ],
                    [
                        "http://cmt#Co-author",
                        "http://cmt#hasConflictOfInterest",
                        "http://cmt#Document"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasCo-author",
                        "http://cmt#Co-author"
                    ],
                    [
                        "http://cmt#Co-author",
                        "http://cmt#memberOfConference",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasCo-author",
                        "http://cmt#Co-author"
                    ],
                    [
                        "http://cmt#Co-author",
                        "http://cmt#co-writePaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasCo-author",
                        "http://cmt#Co-author"
                    ],
                    [
                        "http://cmt#Co-author",
                        "http://cmt#submitPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasCo-author",
                        "http://cmt#Co-author"
                    ],
                    [
                        "http://cmt#Co-author",
                        "http://cmt#writePaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasBid",
                        "http://cmt#Bid"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasBid",
                        "http://cmt#Bid"
                    ],
                    [
                        "http://cmt#Bid",
                        "http://cmt#adjustedBy",
                        "http://cmt#Reviewer"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#assignedTo",
                        "http://cmt#Reviewer"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#assignedTo",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#hasConflictOfInterest",
                        "http://cmt#Document"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#assignedTo",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#memberOfConference",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#assignedTo",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#assignedByAdministrator",
                        "http://cmt#Administrator"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#assignedTo",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#adjustBid",
                        "http://cmt#Bid"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#assignedTo",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#readPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#assignedTo",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#hasBeenAssigned",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#assignedTo",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#writeReview",
                        "http://cmt#Review"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#assignedTo",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#assignExternalReviewer",
                        "http://cmt#ExternalReviewer"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasSubjectArea",
                        "http://cmt#SubjectArea"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasAuthor",
                        "http://cmt#Author"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasAuthor",
                        "http://cmt#Author"
                    ],
                    [
                        "http://cmt#Author",
                        "http://cmt#hasConflictOfInterest",
                        "http://cmt#Document"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasAuthor",
                        "http://cmt#Author"
                    ],
                    [
                        "http://cmt#Author",
                        "http://cmt#memberOfConference",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasAuthor",
                        "http://cmt#Author"
                    ],
                    [
                        "http://cmt#Author",
                        "http://cmt#submitPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasAuthor",
                        "http://cmt#Author"
                    ],
                    [
                        "http://cmt#Author",
                        "http://cmt#writePaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#hasConflictOfInterest",
                        "http://cmt#Document"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#finalizePaperAssignment",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#runPaperAssignmentTools",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#enableVirtualMeeting",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#startReviewerBidding",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#assignReviewer",
                        "http://cmt#Reviewer"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#enterReviewCriteria",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#printHardcopyMailingManifests",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#enterConferenceDetails",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#setMaxPapers",
                        "http://cmt#ProgramCommitteeMember"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#addProgramCommitteeMember",
                        "http://cmt#ProgramCommitteeMember"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#hasConflictOfInterest",
                        "http://cmt#Document"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#finalizePaperAssignment",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#runPaperAssignmentTools",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#enableVirtualMeeting",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#startReviewerBidding",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#assignReviewer",
                        "http://cmt#Reviewer"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#enterReviewCriteria",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#printHardcopyMailingManifests",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#enterConferenceDetails",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#setMaxPapers",
                        "http://cmt#ProgramCommitteeMember"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#addProgramCommitteeMember",
                        "http://cmt#ProgramCommitteeMember"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByMeta-Reviewer",
                        "http://cmt#Meta-Reviewer"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByMeta-Reviewer",
                        "http://cmt#Meta-Reviewer"
                    ],
                    [
                        "http://cmt#Meta-Reviewer",
                        "http://cmt#hasConflictOfInterest",
                        "http://cmt#Document"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByMeta-Reviewer",
                        "http://cmt#Meta-Reviewer"
                    ],
                    [
                        "http://cmt#Meta-Reviewer",
                        "http://cmt#memberOfConference",
                        "http://cmt#Conference"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByMeta-Reviewer",
                        "http://cmt#Meta-Reviewer"
                    ],
                    [
                        "http://cmt#Meta-Reviewer",
                        "http://cmt#assignedByAdministrator",
                        "http://cmt#Administrator"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByMeta-Reviewer",
                        "http://cmt#Meta-Reviewer"
                    ],
                    [
                        "http://cmt#Meta-Reviewer",
                        "http://cmt#adjustBid",
                        "http://cmt#Bid"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByMeta-Reviewer",
                        "http://cmt#Meta-Reviewer"
                    ],
                    [
                        "http://cmt#Meta-Reviewer",
                        "http://cmt#readPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByMeta-Reviewer",
                        "http://cmt#Meta-Reviewer"
                    ],
                    [
                        "http://cmt#Meta-Reviewer",
                        "http://cmt#hasBeenAssigned",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByMeta-Reviewer",
                        "http://cmt#Meta-Reviewer"
                    ],
                    [
                        "http://cmt#Meta-Reviewer",
                        "http://cmt#writeReview",
                        "http://cmt#Review"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByMeta-Reviewer",
                        "http://cmt#Meta-Reviewer"
                    ],
                    [
                        "http://cmt#Meta-Reviewer",
                        "http://cmt#assignExternalReviewer",
                        "http://cmt#ExternalReviewer"
                    ]
                ]
            ],
            "incoming": [
                [
                    [
                        "http://cmt#Person",
                        "http://cmt#hasConflictOfInterest",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Co-author",
                        "http://cmt#co-writePaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#hasConferenceMember",
                        "http://cmt#Co-author"
                    ],
                    [
                        "http://cmt#Co-author",
                        "http://cmt#co-writePaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasCo-author",
                        "http://cmt#Co-author"
                    ],
                    [
                        "http://cmt#Co-author",
                        "http://cmt#co-writePaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasAuthor",
                        "http://cmt#Co-author"
                    ],
                    [
                        "http://cmt#Co-author",
                        "http://cmt#co-writePaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#paperAssignmentFinalizedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#paperAssignmentToolsRunBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#virtualMeetingEnabledBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#reviewerBiddingStartedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#assignedByAdministrator",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#reviewCriteriaEnteredBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#hardcopyMailingManifestsPrintedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#detailsEnteredBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#ProgramCommitteeMember",
                        "http://cmt#addedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#rejectPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#readPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#ExternalReviewer",
                        "http://cmt#assignedByReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#readPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#readPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#hasConferenceMember",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#readPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Administrator",
                        "http://cmt#assignReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#readPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Bid",
                        "http://cmt#adjustedBy",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#readPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#assignedTo",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#readPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Review",
                        "http://cmt#writtenBy",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#readPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "Naf301459e75e4968a8b053cce79cd113",
                        "http://cmt#markConflictOfInterest",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#hasBeenAssigned",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#ExternalReviewer",
                        "http://cmt#assignedByReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#hasBeenAssigned",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#readByReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#hasBeenAssigned",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#hasConferenceMember",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#hasBeenAssigned",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Administrator",
                        "http://cmt#assignReviewer",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#hasBeenAssigned",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Bid",
                        "http://cmt#adjustedBy",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#hasBeenAssigned",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#assignedTo",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#hasBeenAssigned",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Review",
                        "http://cmt#writtenBy",
                        "http://cmt#Reviewer"
                    ],
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#hasBeenAssigned",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Author",
                        "http://cmt#submitPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#hasConferenceMember",
                        "http://cmt#Author"
                    ],
                    [
                        "http://cmt#Author",
                        "http://cmt#submitPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasAuthor",
                        "http://cmt#Author"
                    ],
                    [
                        "http://cmt#Author",
                        "http://cmt#submitPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#paperAssignmentFinalizedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#paperAssignmentToolsRunBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#virtualMeetingEnabledBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#reviewerBiddingStartedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Reviewer",
                        "http://cmt#assignedByAdministrator",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#reviewCriteriaEnteredBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#hardcopyMailingManifestsPrintedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#detailsEnteredBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#ProgramCommitteeMember",
                        "http://cmt#addedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#acceptedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#rejectedBy",
                        "http://cmt#Administrator"
                    ],
                    [
                        "http://cmt#Administrator",
                        "http://cmt#acceptPaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Author",
                        "http://cmt#writePaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Conference",
                        "http://cmt#hasConferenceMember",
                        "http://cmt#Author"
                    ],
                    [
                        "http://cmt#Author",
                        "http://cmt#writePaper",
                        "http://cmt#Paper"
                    ]
                ],
                [
                    [
                        "http://cmt#Paper",
                        "http://cmt#hasAuthor",
                        "http://cmt#Author"
                    ],
                    [
                        "http://cmt#Author",
                        "http://cmt#writePaper",
                        "http://cmt#Paper"
                    ]
                ]
            ]
        },
        {
            "class": "http://ekaw#Paper",
            "source": "cmt",
            "outgoing": [],
            "incoming": []
        },
        {
            "class": "http://ekaw#Poster_Paper",
            "source": "cmt",
            "outgoing": [],
            "incoming": []
        }
    ],
    "summarize_class_paths": [
        {
            "label": "Paper",
            "class": "http://cmt#Paper",
            "source": "cmt",
            "outgoing": [
                "Paper -[hasDecision]-> Decision",
                "Paper -[readByReviewer]-> Reviewer -[hasConflictOfInterest]-> Document",
                "Paper -[readByReviewer]-> Reviewer -[memberOfConference]-> Conference",
                "Paper -[readByReviewer]-> Reviewer -[assignedByAdministrator]-> Administrator",
                "Paper -[readByReviewer]-> Reviewer -[adjustBid]-> Bid",
                "Paper -[readByReviewer]-> Reviewer -[readPaper]-> Paper",
                "Paper -[readByReviewer]-> Reviewer -[hasBeenAssigned]-> Paper",
                "Paper -[readByReviewer]-> Reviewer -[writeReview]-> Review",
                "Paper -[readByReviewer]-> Reviewer -[assignExternalReviewer]-> ExternalReviewer",
                "Paper -[hasCo-author]-> Co-author -[hasConflictOfInterest]-> Document",
                "Paper -[hasCo-author]-> Co-author -[memberOfConference]-> Conference",
                "Paper -[hasCo-author]-> Co-author -[co-writePaper]-> Paper",
                "Paper -[hasCo-author]-> Co-author -[submitPaper]-> Paper",
                "Paper -[hasCo-author]-> Co-author -[writePaper]-> Paper",
                "Paper -[hasBid]-> Bid -[adjustedBy]-> Reviewer",
                "Paper -[assignedTo]-> Reviewer -[hasConflictOfInterest]-> Document",
                "Paper -[assignedTo]-> Reviewer -[memberOfConference]-> Conference",
                "Paper -[assignedTo]-> Reviewer -[assignedByAdministrator]-> Administrator",
                "Paper -[assignedTo]-> Reviewer -[adjustBid]-> Bid",
                "Paper -[assignedTo]-> Reviewer -[readPaper]-> Paper",
                "Paper -[assignedTo]-> Reviewer -[hasBeenAssigned]-> Paper",
                "Paper -[assignedTo]-> Reviewer -[writeReview]-> Review",
                "Paper -[assignedTo]-> Reviewer -[assignExternalReviewer]-> ExternalReviewer",
                "Paper -[hasSubjectArea]-> SubjectArea",
                "Paper -[hasAuthor]-> Author -[hasConflictOfInterest]-> Document",
                "Paper -[hasAuthor]-> Author -[memberOfConference]-> Conference",
                "Paper -[hasAuthor]-> Author -[submitPaper]-> Paper",
                "Paper -[hasAuthor]-> Author -[writePaper]-> Paper",
                "Paper -[acceptedBy]-> Administrator -[hasConflictOfInterest]-> Document",
                "Paper -[acceptedBy]-> Administrator -[finalizePaperAssignment]-> Conference",
                "Paper -[acceptedBy]-> Administrator -[runPaperAssignmentTools]-> Conference",
                "Paper -[acceptedBy]-> Administrator -[enableVirtualMeeting]-> Conference",
                "Paper -[acceptedBy]-> Administrator -[startReviewerBidding]-> Conference",
                "Paper -[acceptedBy]-> Administrator -[assignReviewer]-> Reviewer",
                "Paper -[acceptedBy]-> Administrator -[enterReviewCriteria]-> Conference",
                "Paper -[acceptedBy]-> Administrator -[rejectPaper]-> Paper",
                "Paper -[acceptedBy]-> Administrator -[printHardcopyMailingManifests]-> Conference",
                "Paper -[acceptedBy]-> Administrator -[enterConferenceDetails]-> Conference",
                "Paper -[acceptedBy]-> Administrator -[setMaxPapers]-> ProgramCommitteeMember",
                "Paper -[acceptedBy]-> Administrator -[acceptPaper]-> Paper",
                "Paper -[acceptedBy]-> Administrator -[addProgramCommitteeMember]-> ProgramCommitteeMember",
                "Paper -[rejectedBy]-> Administrator -[hasConflictOfInterest]-> Document",
                "Paper -[rejectedBy]-> Administrator -[finalizePaperAssignment]-> Conference",
                "Paper -[rejectedBy]-> Administrator -[runPaperAssignmentTools]-> Conference",
                "Paper -[rejectedBy]-> Administrator -[enableVirtualMeeting]-> Conference",
                "Paper -[rejectedBy]-> Administrator -[startReviewerBidding]-> Conference",
                "Paper -[rejectedBy]-> Administrator -[assignReviewer]-> Reviewer",
                "Paper -[rejectedBy]-> Administrator -[enterReviewCriteria]-> Conference",
                "Paper -[rejectedBy]-> Administrator -[rejectPaper]-> Paper",
                "Paper -[rejectedBy]-> Administrator -[printHardcopyMailingManifests]-> Conference",
                "Paper -[rejectedBy]-> Administrator -[enterConferenceDetails]-> Conference",
                "Paper -[rejectedBy]-> Administrator -[setMaxPapers]-> ProgramCommitteeMember",
                "Paper -[rejectedBy]-> Administrator -[acceptPaper]-> Paper",
                "Paper -[rejectedBy]-> Administrator -[addProgramCommitteeMember]-> ProgramCommitteeMember",
                "Paper -[readByMeta-Reviewer]-> Meta-Reviewer -[hasConflictOfInterest]-> Document",
                "Paper -[readByMeta-Reviewer]-> Meta-Reviewer -[memberOfConference]-> Conference",
                "Paper -[readByMeta-Reviewer]-> Meta-Reviewer -[assignedByAdministrator]-> Administrator",
                "Paper -[readByMeta-Reviewer]-> Meta-Reviewer -[adjustBid]-> Bid",
                "Paper -[readByMeta-Reviewer]-> Meta-Reviewer -[readPaper]-> Paper",
                "Paper -[readByMeta-Reviewer]-> Meta-Reviewer -[hasBeenAssigned]-> Paper",
                "Paper -[readByMeta-Reviewer]-> Meta-Reviewer -[writeReview]-> Review",
                "Paper -[readByMeta-Reviewer]-> Meta-Reviewer -[assignExternalReviewer]-> ExternalReviewer"
            ],
            "incoming": [
                "Person -[hasConflictOfInterest]-> Paper",
                "Co-author -[co-writePaper]-> Paper",
                "Conference -[hasConferenceMember]-> Co-author -[co-writePaper]-> Paper",
                "Paper -[hasCo-author]-> Co-author -[co-writePaper]-> Paper",
                "Paper -[hasAuthor]-> Co-author -[co-writePaper]-> Paper",
                "Administrator -[rejectPaper]-> Paper",
                "Conference -[paperAssignmentFinalizedBy]-> Administrator -[rejectPaper]-> Paper",
                "Conference -[paperAssignmentToolsRunBy]-> Administrator -[rejectPaper]-> Paper",
                "Conference -[virtualMeetingEnabledBy]-> Administrator -[rejectPaper]-> Paper",
                "Conference -[reviewerBiddingStartedBy]-> Administrator -[rejectPaper]-> Paper",
                "Reviewer -[assignedByAdministrator]-> Administrator -[rejectPaper]-> Paper",
                "Conference -[reviewCriteriaEnteredBy]-> Administrator -[rejectPaper]-> Paper",
                "Conference -[hardcopyMailingManifestsPrintedBy]-> Administrator -[rejectPaper]-> Paper",
                "Conference -[detailsEnteredBy]-> Administrator -[rejectPaper]-> Paper",
                "ProgramCommitteeMember -[addedBy]-> Administrator -[rejectPaper]-> Paper",
                "Paper -[acceptedBy]-> Administrator -[rejectPaper]-> Paper",
                "Paper -[rejectedBy]-> Administrator -[rejectPaper]-> Paper",
                "Reviewer -[readPaper]-> Paper",
                "ExternalReviewer -[assignedByReviewer]-> Reviewer -[readPaper]-> Paper",
                "Paper -[readByReviewer]-> Reviewer -[readPaper]-> Paper",
                "Conference -[hasConferenceMember]-> Reviewer -[readPaper]-> Paper",
                "Administrator -[assignReviewer]-> Reviewer -[readPaper]-> Paper",
                "Bid -[adjustedBy]-> Reviewer -[readPaper]-> Paper",
                "Paper -[assignedTo]-> Reviewer -[readPaper]-> Paper",
                "Review -[writtenBy]-> Reviewer -[readPaper]-> Paper",
                "Naf301459e75e4968a8b053cce79cd113 -[markConflictOfInterest]-> Paper",
                "Reviewer -[hasBeenAssigned]-> Paper",
                "ExternalReviewer -[assignedByReviewer]-> Reviewer -[hasBeenAssigned]-> Paper",
                "Paper -[readByReviewer]-> Reviewer -[hasBeenAssigned]-> Paper",
                "Conference -[hasConferenceMember]-> Reviewer -[hasBeenAssigned]-> Paper",
                "Administrator -[assignReviewer]-> Reviewer -[hasBeenAssigned]-> Paper",
                "Bid -[adjustedBy]-> Reviewer -[hasBeenAssigned]-> Paper",
                "Paper -[assignedTo]-> Reviewer -[hasBeenAssigned]-> Paper",
                "Review -[writtenBy]-> Reviewer -[hasBeenAssigned]-> Paper",
                "Author -[submitPaper]-> Paper",
                "Conference -[hasConferenceMember]-> Author -[submitPaper]-> Paper",
                "Paper -[hasAuthor]-> Author -[submitPaper]-> Paper",
                "Administrator -[acceptPaper]-> Paper",
                "Conference -[paperAssignmentFinalizedBy]-> Administrator -[acceptPaper]-> Paper",
                "Conference -[paperAssignmentToolsRunBy]-> Administrator -[acceptPaper]-> Paper",
                "Conference -[virtualMeetingEnabledBy]-> Administrator -[acceptPaper]-> Paper",
                "Conference -[reviewerBiddingStartedBy]-> Administrator -[acceptPaper]-> Paper",
                "Reviewer -[assignedByAdministrator]-> Administrator -[acceptPaper]-> Paper",
                "Conference -[reviewCriteriaEnteredBy]-> Administrator -[acceptPaper]-> Paper",
                "Conference -[hardcopyMailingManifestsPrintedBy]-> Administrator -[acceptPaper]-> Paper",
                "Conference -[detailsEnteredBy]-> Administrator -[acceptPaper]-> Paper",
                "ProgramCommitteeMember -[addedBy]-> Administrator -[acceptPaper]-> Paper",
                "Paper -[acceptedBy]-> Administrator -[acceptPaper]-> Paper",
                "Paper -[rejectedBy]-> Administrator -[acceptPaper]-> Paper",
                "Author -[writePaper]-> Paper",
                "Conference -[hasConferenceMember]-> Author -[writePaper]-> Paper",
                "Paper -[hasAuthor]-> Author -[writePaper]-> Paper"
            ]
        },
        {
            "label": "Paper",
            "class": "http://ekaw#Paper",
            "source": "cmt",
            "outgoing": [],
            "incoming": []
        },
        {
            "label": "Poster_Paper",
            "class": "http://ekaw#Poster_Paper",
            "source": "cmt",
            "outgoing": [],
            "incoming": []
        }
    ],
    "summarize_contextual_class_paths": [
        {
            "class": "http://cmt#Paper",
            "source": "cmt",
            "label": "Paper",
            "outgoing": [
                "Paper -[hasDecision]-> Decision",
                "Paper -[rejectedBy]-> Administrator"
            ],
            "incoming": [
                "Paper -[rejectedBy]-> Administrator",
                "Administrator -[rejectPaper]-> Paper",
                "Conference -[paperAssignmentFinalizedBy]-> Administrator -[rejectPaper]-> Paper",
                "Conference -[paperAssignmentToolsRunBy]-> Administrator -[rejectPaper]-> Paper",
                "Conference -[reviewerBiddingStartedBy]-> Administrator -[rejectPaper]-> Paper",
                "Conference -[reviewCriteriaEnteredBy]-> Administrator -[rejectPaper]-> Paper",
                "Conference -[hardcopyMailingManifestsPrintedBy]-> Administrator -[rejectPaper]-> Paper",
                "Conference -[detailsEnteredBy]-> Administrator -[rejectPaper]-> Paper",
                "ProgramCommitteeMember -[addedBy]-> Administrator -[rejectPaper]-> Paper"
            ]
        },
        {
            "class": "http://ekaw#Paper",
            "source": "cmt",
            "label": "Paper",
            "outgoing": [],
            "incoming": []
        },
        {
            "class": "http://ekaw#Poster_Paper",
            "source": "cmt",
            "label": "Poster_Paper",
            "outgoing": [],
            "incoming": []
        }
    ],
    "query": `
    PREFIX cmt: <http://cmt#>
PREFIX ekaw: <http://ekaw#>

SELECT ?paper
WHERE {
  {
    SERVICE <http://cmt> {
      ?paper a cmt:Paper .
      ?paper cmt:hasDecision ?decision .
      ?decision a cmt:Rejection .
    }
  }
  UNION
  {
    SERVICE <http://ekaw> {
      ?paper a ekaw:Rejected_Paper .
    }
  }
}`
}
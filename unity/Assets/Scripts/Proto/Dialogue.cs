using System.Collections.Generic;
using UnityEngine;

namespace Rebound.Proto
{
    /// <summary>Реплика: кто и что говорит.</summary>
    public sealed class DialogueLine
    {
        public string Speaker;
        public string Text;

        public DialogueLine(string speaker, string text)
        {
            Speaker = speaker;
            Text = text;
        }
    }

    /// <summary>
    /// Разговор: цепочка реплик и, необязательно, вопрос с вариантами ответа.
    /// Ветвление на один уровень — для прототипа хватает, а структура уже та,
    /// что понадобится сюжету.
    /// </summary>
    public sealed class DialogueScript
    {
        public string Speaker;
        public readonly List<DialogueLine> Lines = new List<DialogueLine>();
        public string Question;
        public string[] Answers;
        public DialogueScript[] Replies;

        public DialogueScript(string speaker)
        {
            Speaker = speaker;
        }

        public DialogueScript Say(string text)
        {
            Lines.Add(new DialogueLine(Speaker, text));
            return this;
        }

        /// <summary>Реплика другого персонажа — внутри того же разговора.</summary>
        public DialogueScript SayAs(string speaker, string text)
        {
            Lines.Add(new DialogueLine(speaker, text));
            return this;
        }

        public DialogueScript Ask(string question, string[] answers, DialogueScript[] replies)
        {
            Question = question;
            Answers = answers;
            Replies = replies;
            return this;
        }
    }

    /// <summary>
    /// Показ диалога и логика выбора. Рисуется через IMGUI: ни Canvas, ни
    /// TMPro не нужны, а в WebGL работает одинаково.
    ///
    /// Ввод: E / Space / Enter — дальше; 1…4 — выбор ответа; Esc — выйти из
    /// разговора (курсор при этом освобождается, иначе в WebGL некуда нажать).
    /// </summary>
    public sealed class DialogueRunner : MonoBehaviour
    {
        public static DialogueRunner Instance { get; private set; }

        public float CharsPerSecond = 45f;
        public bool Busy { get; private set; }

        private DialogueScript _script;
        private int _line;
        private float _typed;
        private bool _questionShown;
        private readonly List<DialogueLine> _reply = new List<DialogueLine>();
        private int _replyLine;
        private bool _inReply;
        private bool _done;

        private GUIStyle _panel;
        private GUIStyle _name;
        private GUIStyle _text;
        private GUIStyle _hint;
        private Texture2D _bg;
        private Texture2D _border;

        private void Awake()
        {
            Instance = this;
        }

        private void OnDestroy()
        {
            if (_bg != null) Destroy(_bg);
            if (_border != null) Destroy(_border);
            if (Instance == this) Instance = null;
        }

        public void Begin(DialogueScript script)
        {
            if (script == null || Busy) return;
            _script = script;
            _line = 0;
            _typed = 0f;
            _questionShown = false;
            _inReply = false;
            _replyLine = 0;
            _reply.Clear();
            _done = false;
            Busy = true;
        }

        private void Update()
        {
            if (!Busy) return;

            var advance = Input.GetKeyDown(KeyCode.E) || Input.GetKeyDown(KeyCode.Space) ||
                          Input.GetKeyDown(KeyCode.Return) || Input.GetKeyDown(KeyCode.KeypadEnter);

            if (Input.GetKeyDown(KeyCode.Escape))
            {
                End();
                return;
            }

            if (_inReply)
            {
                var lineText = _reply[_replyLine].Text;
                Type(ref _typed, lineText);
                if (advance && IsTyped(lineText))
                {
                    _typed = 0f;
                    _replyLine++;
                    if (_replyLine >= _reply.Count) End();
                }

                return;
            }

            if (_questionShown)
            {
                for (var i = 0; i < _script.Answers.Length && i < 4; i++)
                {
                    // KeyCode — enum: складывать с int напрямую нельзя, только через каст.
                    var digit = (KeyCode)((int)KeyCode.Alpha1 + i);
                    var pad = (KeyCode)((int)KeyCode.Keypad1 + i);
                    if (Input.GetKeyDown(digit) || Input.GetKeyDown(pad))
                    {
                        Choose(i);
                        return;
                    }
                }

                return;
            }

            var current = _script.Lines[_line].Text;
            Type(ref _typed, current);

            if (advance && IsTyped(current))
            {
                _typed = 0f;
                _line++;
                if (_line >= _script.Lines.Count)
                {
                    if (_script.Question != null && _script.Answers != null && _script.Answers.Length > 0)
                    {
                        _questionShown = true;
                    }
                    else
                    {
                        End();
                    }
                }
            }
        }

        private void Choose(int index)
        {
            var reply = _script.Replies != null && index < _script.Replies.Length ? _script.Replies[index] : null;
            _questionShown = false;

            if (reply == null)
            {
                End();
                return;
            }

            _reply.Clear();
            _reply.AddRange(reply.Lines);
            _replyLine = 0;
            _typed = 0f;
            _inReply = _reply.Count > 0;

            if (!_inReply) End();
        }

        private void End()
        {
            Busy = false;
            _done = true;
            _script = null;
            _questionShown = false;
            _inReply = false;
            _reply.Clear();
        }

        private void Type(ref float typed, string text)
        {
            typed = Mathf.Min(text.Length, typed + CharsPerSecond * Time.deltaTime);
        }

        private bool IsTyped(string text)
        {
            return _typed >= text.Length;
        }

        private void OnGUI()
        {
            if (!Busy) return;

            EnsureStyles();

            var w = Mathf.Min(Screen.width - 48f, 860f);
            var h = _questionShown ? 210f : 150f;
            var rect = new Rect((Screen.width - w) * 0.5f, Screen.height - h - 36f, w, h);

            GUI.DrawTexture(rect, _border);
            GUI.DrawTexture(new Rect(rect.x + 3f, rect.y + 3f, rect.width - 6f, rect.height - 6f), _bg);

            var speaker = CurrentSpeaker();
            GUI.Label(new Rect(rect.x + 22f, rect.y + 14f, rect.width - 44f, 26f), speaker, _name);

            if (_questionShown)
            {
                GUI.Label(new Rect(rect.x + 22f, rect.y + 44f, rect.width - 44f, 40f), _script.Question, _text);
                for (var i = 0; i < _script.Answers.Length; i++)
                {
                    var y = rect.y + 92f + i * 30f;
                    GUI.Label(new Rect(rect.x + 34f, y, rect.width - 56f, 28f),
                              (i + 1) + ".  " + _script.Answers[i], _text);
                }

                GUI.Label(new Rect(rect.x + 22f, rect.yMax - 30f, rect.width - 44f, 22f),
                          "1…" + _script.Answers.Length + " — ответить", _hint);
                return;
            }

            var body = _inReply ? _reply[_replyLine].Text : _script.Lines[_line].Text;
            var shown = body.Substring(0, Mathf.Clamp(Mathf.FloorToInt(_typed), 0, body.Length));
            GUI.Label(new Rect(rect.x + 22f, rect.y + 46f, rect.width - 44f, rect.height - 96f), shown, _text);
            GUI.Label(new Rect(rect.x + 22f, rect.yMax - 30f, rect.width - 44f, 22f),
                      IsTyped(body) ? "E — дальше" : "…", _hint);
        }

        private string CurrentSpeaker()
        {
            if (_inReply) return _reply[_replyLine].Speaker;
            if (_questionShown) return _script.Speaker;
            return _script.Lines[_line].Speaker;
        }

        private void EnsureStyles()
        {
            if (_panel != null) return;

            _bg = Solid(new Color(0.07f, 0.06f, 0.10f, 0.94f));
            _border = Solid(new Color(0.85f, 0.55f, 0.72f, 1f));

            _panel = new GUIStyle();
            _name = new GUIStyle(GUI.skin.label)
            {
                fontSize = 20,
                fontStyle = FontStyle.Bold,
                wordWrap = false,
            };
            _name.normal.textColor = new Color(1f, 0.78f, 0.89f);

            _text = new GUIStyle(GUI.skin.label)
            {
                fontSize = 18,
                wordWrap = true,
                richText = false,
            };
            _text.normal.textColor = new Color(0.96f, 0.95f, 0.98f);

            _hint = new GUIStyle(GUI.skin.label)
            {
                fontSize = 14,
                alignment = TextAnchor.MiddleRight,
            };
            _hint.normal.textColor = new Color(0.78f, 0.74f, 0.86f);
        }

        private static Texture2D Solid(Color color)
        {
            var tex = new Texture2D(1, 1, TextureFormat.RGBA32, false);
            tex.SetPixel(0, 0, color);
            tex.Apply();
            return tex;
        }

        /// <summary>Разговор закончился в этом кадре — HUD подсветит подсказку.</summary>
        public bool JustFinished()
        {
            if (!_done) return false;
            _done = false;
            return true;
        }
    }
}

(function (LAB) {
'use strict';

// Chinese for the tutorial pop-over. Keys must match the English source exactly.

const ZH_TUTORIAL = {
  'Tutorial': '教程',
  'Close': '关闭',
  'Back': '上一步',
  'Next': '下一步',
  'Start': '开始',
  'Step {n} of {total}': '第 {n} 步，共 {total} 步',

  'Welcome to the Crime Busters lab': '欢迎来到犯罪侦查实验室',
  'This is a practice lab for the Division B Crime Busters event. You work a crime case the way a forensic chemist would: run tests on the evidence, compare the results, and decide who did it.': '这是 B 组“犯罪侦查”项目的练习实验室。你要像法医化学家一样处理案件：对证物做测试，对比结果，找出真凶。',
  'Nothing here can hurt anyone, so try things, make mistakes, and start over as often as you like.': '这里不会伤到任何人，所以放心尝试、犯错，随时重来。',
  'This tour points at each part of the page as it goes. Use the Tutorial button in the top bar to open it again at any time.': '导览会随步骤指出页面上的各个部分。想再看时，点击顶部栏的“教程”按钮即可。',

  '1. Choose a mode': '1. 选择模式',
  'The highlighted tabs pick what you do.': '高亮的标签决定你要做什么。',
  'New case: a made-up crime with suspects, clues and a report to fill in. This is the real thing, and it is scored.': '新案件：一桩虚构的案件，有嫌疑人、线索和需要填写的报告。这是正式练习，会计分。',
  'Drill: short exercises on one skill, such as PPE, heating a tube, chromatography or measuring.': '训练：针对单项技能的短练习，如防护装备、加热试管、色谱法或测量。',
  'Sandbox: a free bench with ten unknown samples. Test them and guess what each one is.': '自由练习：一张自由的实验台，有十种未知样品。检测它们并猜出各是什么。',
  'Chem Lab: mix chemicals in beakers and watch what happens. There is nothing to score.': '化学实验室：在烧杯里混合化学品，观察会发生什么。不计分。',
  'Start with the Sandbox if you have never used the lab before.': '如果第一次使用，建议先从“自由练习”开始。',

  '2. Safety comes first': '2. 安全第一',
  'Click the highlighted Kit Box at the top of the left shelf and put on your PPE: goggles, apron and gloves. A test only counts as good technique if you were dressed for it.': '点击左侧架子顶部高亮的工具箱，穿戴好防护装备：护目镜、围裙和手套。只有穿戴整齐，测试才算规范操作。',
  'The tag on the Kit Box shows how many pieces you have on.': '工具箱上的标记显示你已穿戴了几件。',
  'Do this before every case. It is worth points in the real event.': '每个案件开始前都先做这一步。在真实比赛中这是有分数的。',

  '3. The tests': '3. 测试',
  'This block of the shelf lists the tests, most common first. Click one, such as the Vinegar test or the pH test, and the lab opens the right tool and tells you the steps.': '架子的这一块列出了各项测试，最常用的排在前面。点击其中一项，如醋测试或 pH 测试，实验室会打开对应工具并告诉你步骤。',
  '4. The equipment': '4. 器材',
  'Below the tests is the equipment, the same items as the Division B equipment list. Click a tool to bring it to the bench.': '测试下面是器材，与 B 组器材清单一致。点击一件工具即可把它拿到实验台上。',
  'Hover over a tool to see what it is for.': '把鼠标放在工具上可以看到它的用途。',
  'A green number on a test shows how many times you have run it.': '测试上的绿色数字表示你已做过几次。',

  '5. Work at the bench': '5. 在实验台上操作',
  'The highlighted area is the bench. Pick the evidence you are testing (U1, U2 and so on) in the case file, choose a well or tool, then press the action buttons to run the test.': '高亮的区域是实验台。在案件档案中选择要测试的证物（U1、U2 等），选好孔位或工具，再点击操作按钮进行测试。',
  'Results appear here as you go. Write them down: they are your evidence.': '结果会随操作显示在这里。把它们记下来，这就是你的证据。',
  'Use a clean dropper, spatula and electrodes for each sample. Rinse them between samples or the results get contaminated.': '每个样品都要用干净的滴管、药匙和电极。样品之间要冲洗，否则结果会被污染。',
  'Put a drop on pH paper with a rod. Do not dip the paper.': '用玻璃棒把一滴液体点在 pH 试纸上，不要把试纸浸入液体。',
  'Read a liquid level at eye level.': '读取液面时视线要与液面相平。',
  '6. Check your technique': '6. 检查操作规范',
  'The Technique log lists what you did right and wrong at the bench, and shows how many points each is worth.': '“操作规范记录”会列出你在实验台上做对和做错的地方，以及每项的分值。',

  '7. The case file': '7. 案件档案',
  'This panel is your case file and it stays on screen all the time. It holds the brief, the scene clues, and each suspect with what they own and where they say they were.': '这个面板是你的案件档案，始终显示在屏幕上。里面有案情简介、现场线索，以及每位嫌疑人的随身物品和不在场说明。',
  'Use the notebook to jot down results. Mark each suspect Suspect or Cleared as the evidence comes in.': '用笔记本记录结果。随着证据出现，把每位嫌疑人标记为“嫌疑”或“已排除”。',
  'Your notes, marks and bench are saved in your browser, so you can close the tab and carry on later.': '你的笔记、标记和实验台都保存在浏览器中，关闭页面后可以继续。',

  '8. Answer and submit': '8. 作答并提交',
  'The report has the case questions. Answer them from your evidence. The score box at the top shows how many you have answered, not your mark.': '报告里有案件问题。根据你的证据作答。顶部的计分框显示的是已答题数，不是得分。',
  'When you are ready, press Submit and press it again to confirm. Answers lock and your score appears, with the right answers shown.': '准备好后点击提交，再点一次确认。答案会锁定，随后显示得分和正确答案。',
  'Submitting is final for that case. Use Reset to try the same case again from scratch.': '提交后该案件不能再修改。想重做同一案件，请用“重置”从头开始。',

  '9. Handy controls': '9. 实用控件',
  'Easy / Normal / Hard: how many suspects and how close the evidence is. Changing it restarts the case.': '简单 / 普通 / 困难：决定嫌疑人数量和证据的相近程度。更改后案件会重新开始。',
  'Seed: every case has a number. Type one in and press Load seed to get the same case again, for example to compare with a friend.': '种子：每个案件都有编号。输入编号并点击“载入种子”即可得到同一案件，例如与朋友对比。',
  'Random case: a brand new case.': '随机案件：全新的案件。',
  'Reset: starts the current mode over. Press it twice to confirm.': '重置：让当前模式从头开始。需要点两次确认。',
  'EN / EN+中文 / 中文: the whole page switches language without losing your work.': 'EN / EN+中文 / 中文：整个页面切换语言，不会丢失你的进度。',
  'That is everything. Pick a mode and get started.': '就这些。选一个模式开始吧。',
};

Object.assign(LAB, { ZH_TUTORIAL: ZH_TUTORIAL });
})(window.LAB);

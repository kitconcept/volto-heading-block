# kitconcept's volto-heading-block Release Notes

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/volto/developer-guidelines/contributing.html#create-a-pull-request
-->

<!-- towncrier release notes start -->

## 2.6.1 (2026-12-10)

### Bugfix

- Fix Table of Contents links to Heading blocks @iRohitSingh 

## 2.6.0 (2026-11-06)

### Feature

- Added the schema and the documentation of the heading block to the `@blocks-schema` endpoint of Volto 19.6 or later, so agents and reference documentation can describe the block. The settings form now stores its changes through a data adapter. @ericof [#30](https://github.com/kitconcept/volto-heading-block/issue/30)

## 2.5.0 (2025-07-23)

### Feature

- Add Spanish translation #24 @macagua [#24](https://github.com/kitconcept/volto-heading-block/issue/24)

## 2.4.2 (2025-06-16)

### Bugfix

- If the heading block on a page is selected, the page properties (text input) on the right side (sidebar) cannot get edited because the cursor keeps jumping back to the heading block. The provided change should fix this. @tomschall [#23](https://github.com/kitconcept/volto-heading-block/issue/23)

## 2.4.1 (2025-05-16)

### Internal

- Re-release it for metadata fixes. @sneridagh 

## 2.4.0 (2023-09-14)

### Feature

- Update docker and CI config @sneridagh [#18](https://github.com/kitconcept/volto-export/pull/18)

### Bugfix

- Remove anonymous default export @sneridagh [#16](https://github.com/kitconcept/volto-export/pull/16)


## 2.3.0 (2023-06-06)

### Feature

- Add Brazilian Portuguese translation @ericof [#14](https://github.com/kitconcept/volto-export/pull/14)


## 2.2.0 (2023-02-20)

### Feature

- Move to the new add-on testing based on docker @sneridagh [#13](https://github.com/kitconcept/volto-export/pull/13)

### Bugfix

- Fix decoding of html entities @reebalazs [#10](https://github.com/kitconcept/volto-export/pull/10)
- Include headings in the volto Table of Contents block. @danalvrz [#12](https://github.com/kitconcept/volto-export/pull/12)


## 2.1.2 (2022-09-12)

### Bugfix

- Fix copied and pasting from heading block to heading block will create html for antother heading block inside the one pasted in @jackahl

## 2.1.1 (2022-08-29)

### Bugfix

- Fix editor can't add a blank in firefox @iFlameing

## 2.1.0 (2022-07-22)

### Feature

- Remove option to chose heading order when only one heading type is selected @kindermann

## 2.0.1 (2022-06-02)

### Bugfix

- Fix default value for heading text @sneridagh
- Move the type of block to `text` group @sneridagh
- Cleanup if html is pasted, convert it to plain text @sneridagh
- Add inner container to edit mode @sneridagh

## 2.0.0 (2022-05-26)

### Breaking

- Overhauled the `Edit` component now it's class-styled since `react-contenteditable` and the `content-editable` browser feature has some problems with the functional lifecycle @sneridagh

### Feature

- Better self-focus management @sneridagh
- Add support for new Volto 16 styling wrapper @sneridagh

### Bugfix

- Do not allow line breaks @sneridagh

### Internal

- Remove from npm packaging `README` resources @sneridagh

## 1.0.0 (2022-04-22)

### Bugfix

- Fix heading block @iRohitSingh

### Internal

- Added github workflows @robgietema

## 1.0.0-alpha.1 (2021-10-23)

### Feature

- Always center by default the heading @sneridagh

### Bugfix

- Fix bug in `View` because the default is not set @sneridagh

## 1.0.0-alpha.0 (2021-10-21)

### Feature

- Initial release @sneridagh @tisto
